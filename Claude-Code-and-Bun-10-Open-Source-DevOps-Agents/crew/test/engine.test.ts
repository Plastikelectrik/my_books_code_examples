import { beforeEach, expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { claudeEngine } from "../kit/claude";
import { localEngine } from "../kit/local";
import { faults } from "../kit/shape";
import type { Call, Prepared } from "../kit/stand-in";

const shape = {
  type: "object",
  fields: {
    word: { type: "string", enum: ["yes", "no"] },
    lines: {
      type: "array",
      max: 2,
      items: { type: "integer" },
    },
  },
} as const;
const good = { word: "yes", lines: [1] };
const job = { role: "R", task: "T", shape };

let folder: string;
beforeEach(async () => {
  folder = await mkdtemp("/tmp/engine-");
});
async function engine(...answers: Prepared[]) {
  await Bun.write(
    `${folder}/answers.json`,
    JSON.stringify(answers),
  );
  const file = `${import.meta.dir}/../kit/stand-in.ts`;
  return claudeEngine({
    bin: ["bun", file, "--folder", folder],
  });
}
const calls = async () =>
  (await Bun.file(`${folder}/calls.jsonl`).text())
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line) as Call);

test("returns the value with its type", async () => {
  const { value, usd } = await (
    await engine({ value: good, usd: 0.02 })
  ).ask(job);
  expect(value.lines[0]).toBe(1);
  expect(usd).toBe(0.02);
});

test("without tools, it says so explicitly", async () => {
  await (await engine({ value: good })).ask(job);
  const [call] = await calls();
  expect(call!.options.tools).toBe("");
  expect(call!.options.allowedTools).toBeUndefined();
});

test("allows one command, not the whole shell", async () => {
  const tools = [
    "Read",
    "Bash(bun test)",
    "Bash(git diff *)",
  ];
  await (
    await engine({ value: good })
  ).ask({ ...job, tools });
  const { options } = (await calls())[0]!;
  expect(options.tools).toBe("Read,Bash");
  expect(options.allowedTools).toBe(tools.join(","));
});

test("our secrets do not reach it", async () => {
  await engine({ value: good });
  const kit = `${import.meta.dir}/../kit`;
  const bin = [
    "bun",
    `${kit}/stand-in.ts`,
    "--folder",
    folder,
  ];
  const code = `import { claudeEngine } from "${kit}/claude";
    await claudeEngine({ bin: ${JSON.stringify(bin)} })
      .ask(${JSON.stringify(job)});`;
  const probe = Bun.spawn(["bun", "-e", code], {
    env: { ...process.env, DEPLOY_KEY: "secret" },
  });
  await probe.exited;
  const [call] = await calls();
  expect(call!.env).toContain("PATH");
  expect(call!.env).not.toContain("DEPLOY_KEY");
});

test("an error is never taken for an answer", async () => {
  const broken = await engine(
    { error: "Not signed in" },
    { value: { word: "maybe", lines: [] } },
  );
  await expect(broken.ask(job)).rejects.toThrow(
    "Not signed in",
  );
  await expect(broken.ask(job)).rejects.toThrow(
    "one of yes, no",
  );
});

test("finds every fault at once", () => {
  const value = { word: 1, lines: [1.5], more: true };
  expect(faults(shape, value)).toEqual([
    "answer.word: not a text",
    "answer.lines[0]: must be from -Infinity to Infinity",
    "answer.more: is not expected",
  ]);
});

test("the local engine answers in the same way", async () => {
  const server = Bun.serve({
    port: 0,
    fetch: () =>
      Response.json({
        content: [{ type: "tool_use", input: good }],
      }),
  });
  const local = localEngine({
    model: "m",
    url: server.url.href,
  });
  expect((await local.ask(job)).value).toEqual(
    good as never,
  );
  const withTools = { ...job, tools: ["Read"] };
  await expect(local.ask(withTools)).rejects.toThrow(
    "needs tools",
  );
  await server.stop(true);
});
