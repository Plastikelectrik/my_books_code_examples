import { $ } from "bun";
import { expect, test } from "bun:test";
import { chmod, mkdtemp } from "node:fs/promises";
import { runAgent } from "../src/agent/loop";
import { s } from "../src/agent/schema";
import { defineTool } from "../src/agent/tool";
import { repairWithClaude } from "../src/caretaker/claude";
import type { Caretaker } from "../src/caretaker/kit";
import { createChatModel } from "../src/model/chat";
import { fakeModel, say } from "../src/model/fake";
import { withFallback } from "../src/model/fallback";
import { ModelError } from "../src/model/http";
import type { Model } from "../src/model/types";
import { openDatabase } from "../src/runs/db";
import { remembers } from "../tools/context";

const adder = defineTool({
  name: "add",
  description: "Adds",
  input: s.object({ a: s.integer("a", 0, 9) }),
  run: ({ a }) => String(a + 1),
});

test("an agent works with the other format", async () => {
  const bodies: { messages: unknown[] }[] = [];
  const server = Bun.serve({
    port: 0,
    async fetch(request) {
      bodies.push((await request.json()) as never);
      const call = {
        id: "c1",
        type: "function",
        function: { name: "add", arguments: '{"a":4}' },
      };
      const message =
        bodies.length === 1
          ? {
              role: "assistant",
              content: null,
              tool_calls: [call],
            }
          : { role: "assistant", content: "It is 5" };
      return Response.json({
        // It says "stop" also when it asks for a tool
        choices: [{ message, finish_reason: "stop" }],
        usage: {
          prompt_tokens: 10,
          completion_tokens: 2,
        },
      });
    },
  });
  const baseUrl = server.url.href;
  const result = await runAgent({
    model: createChatModel({ baseUrl, model: "m" }),
    system: "S",
    tools: [adder],
    task: "4 + 1?",
  });
  await server.stop(true);
  expect(result).toMatchObject({
    status: "done",
    text: "It is 5",
  });
  expect(result.usage.input).toBe(20);
  expect(bodies[1]!.messages).toMatchObject([
    { role: "system", content: "S" },
    { role: "user", content: "4 + 1?" },
    { role: "assistant", tool_calls: [{ id: "c1" }] },
    { role: "tool", tool_call_id: "c1", content: "5" },
  ]);
});

const failing = (status: number, canRetry: boolean) => {
  const model = {
    name: "first",
    calls: 0,
    async complete(): Promise<never> {
      model.calls++;
      throw new ModelError("down", status, canRetry);
    },
  };
  return model;
};
const request = { system: "", messages: [] };

test("uses the second, and lets the first rest", async () => {
  let now = 0;
  const first = failing(503, true);
  const changes: string[] = [];
  const model = withFallback(
    [first, fakeModel([say("a"), say("b"), say("c")])],
    {
      now: () => now,
      onChange: (from, to) =>
        changes.push(`${from} > ${to}`),
    },
  );
  await model.complete(request);
  await model.complete(request);
  expect(first.calls).toBe(1);
  now = 61_000;
  await model.complete(request);
  expect(first.calls).toBe(2);
  expect(changes[0]).toBe("first > simulated");
});

test("an error of ours is not hidden", async () => {
  const second = fakeModel([say("never")]);
  const model = withFallback([
    failing(400, false),
    second,
  ]);
  await expect(model.complete(request)).rejects.toThrow(
    "down",
  );
  expect(second.requests).toHaveLength(0);
});

test("discovers a model that forgets", async () => {
  /** It only sees the last characters, and says nothing */
  const forgetful = (size: number): Model => ({
    name: "forgetful",
    async complete({ messages }) {
      const seen = JSON.stringify(messages).slice(-size);
      const word =
        seen.match(/zebra-\d+/)?.[0] ?? "I do not know";
      return fakeModel([say(word)]).complete(request);
    },
  });
  expect(await remembers(forgetful(1e6), 2000)).toBe(
    true,
  );
  expect(await remembers(forgetful(5000), 2000)).toBe(
    false,
  );
});

/** A project with an error, and a program called claude */
async function scene(script: string) {
  const base = await mkdtemp("/tmp/claude-");
  const repository = `${base}/project`;
  await Bun.write(
    `${repository}/a.ts`,
    "export const n = 1;\n",
  );
  const who = [
    "-c",
    "user.name=t",
    "-c",
    "user.email=t@t.t",
  ];
  await $`git init -q && git add -A`
    .cwd(repository)
    .quiet();
  await $`git ${who} commit -qm x`
    .cwd(repository)
    .quiet();
  await Bun.write(
    `${base}/bin/claude`,
    `#!/bin/sh\n${script}`,
  );
  await chmod(`${base}/bin/claude`, 0o755);
  const app = {
    db: openDatabase(":memory:"),
    model: fakeModel([]),
    repository,
    traces: `${base}/traces`,
    secrets: [],
    version: "test",
  } as unknown as Caretaker;
  const evidence = {
    file: "test/caretaker/issue-1.test.ts",
    content: `import { expect, test } from "bun:test";
import { n } from "../../a";
test("n", () => expect(n).toBe(2));`,
    symptom: "Expected: 2",
    output: "Expected: 2",
  };
  process.env.CLAUDE_BIN = `${base}/bin/claude`;
  const { signal } = new AbortController();
  try {
    return {
      base,
      fix: await repairWithClaude(
        app,
        "1",
        1,
        evidence,
        "",
        signal,
      ),
    };
  } finally {
    delete process.env.CLAUDE_BIN;
  }
}
/** What the original prints, reduced to what we use */
const print = (answer: object) =>
  `echo '${JSON.stringify(answer)}'`;
const ANSWER = print({
  is_error: false,
  result: "",
  structured_output: {
    title: "Correct n",
    explanation: "It was 1",
  },
});

test("the judge accepts good work", async () => {
  const { base, fix } = await scene(`
printf '%s\\n' "$@" > "$(dirname "$0")/args"
cat > "$(dirname "$0")/task"
echo 'export const n = 2;' > a.ts
${ANSWER}`);
  expect(fix!.title).toBe("Correct n");
  expect(fix!.diff).toContain("+export const n = 2;");
  expect(fix!.diff).not.toContain("issue-1.test.ts");
  const task = await Bun.file(`${base}/bin/task`).text();
  expect(task).toContain("Expected: 2");
  const args = await Bun.file(`${base}/bin/args`).text();
  expect(args).toContain("--strict-mcp-config");
});

test("and refuses a bad one, whatever it says", async () => {
  const cheat = `echo 'x' > test/caretaker/issue-1.test.ts\n`;
  expect((await scene(cheat + ANSWER)).fix).toBeNull();
});

test("a session that has expired is an error", async () => {
  const answer = {
    is_error: true,
    result: "Not signed in",
  };
  await expect(scene(print(answer))).rejects.toThrow(
    "Not signed in",
  );
});
