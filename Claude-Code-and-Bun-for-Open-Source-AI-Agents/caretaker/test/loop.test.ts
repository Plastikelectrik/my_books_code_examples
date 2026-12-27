import { expect, test } from "bun:test";
import { runAgent } from "../src/agent/loop";
import { s } from "../src/agent/schema";
import { ToolError, defineTool } from "../src/agent/tool";
import {
  type Step,
  fakeModel,
  lastResults,
  say,
  use,
  useAll,
} from "../src/model/fake";

const log: string[] = [];
const double = defineTool({
  name: "double",
  description: "Doubles a number",
  input: s.object({ n: s.integer("the number", 0, 100) }),
  readOnly: true,
  run: ({ n }) => String(n * 2),
});
const save = defineTool({
  name: "save",
  description: "Saves a text",
  input: s.object({ text: s.string("the text") }),
  async run({ text }) {
    log.push(`start ${text}`);
    await Bun.sleep(1);
    if (text === "forbidden")
      throw new ToolError("disk full");
    if (text === "bug")
      throw new TypeError("our mistake");
    log.push(`end ${text}`);
    return "saved";
  },
});

const run = (steps: Step[], more = {}) => {
  log.length = 0;
  const model = fakeModel(steps);
  const result = runAgent({
    model,
    system: "test",
    tools: [double, save],
    task: "go",
    ...more,
  });
  return { model, result };
};

test("uses a tool and answers with the result", async () => {
  const { result } = run([
    use("double", { n: 21 }),
    (request) => say(`It is ${lastResults(request)}`),
  ]);
  expect(await result).toMatchObject({
    status: "done",
    text: "It is 42",
    turns: 2,
    usage: { input: 200, output: 20 },
  });
});

test.each([
  ["double", { n: "21" }, "n: must be an integer"],
  ["double", { n: 1, m: 2 }, "m: does not exist. Use: n"],
  [
    "triple",
    {},
    'There is no "triple". Use: double, save',
  ],
  ["save", { text: "forbidden" }, "disk full"],
])(
  "explains to the model: %s %p",
  async (name, input, message) => {
    const { model, result } = run([
      use(name, input),
      say("ok"),
    ]);
    expect((await result).status).toBe("done");
    const [answer] =
      model.requests[1]!.messages.at(-1)!.content;
    expect(answer).toMatchObject({ is_error: true });
    expect(lastResults(model.requests[1]!)).toContain(
      message,
    );
  },
);

test("writes go one after another", async () => {
  const { result } = run([
    useAll(
      ["save", { text: "a" }],
      ["save", { text: "b" }],
    ),
    say("ok"),
  ]);
  await result;
  expect(log).toEqual([
    "start a",
    "end a",
    "start b",
    "end b",
  ]);
});

test("every call receives its result, in order", async () => {
  const { model, result } = run([
    useAll(
      ["double", { n: 1 }],
      ["nope", {}],
      ["double", { n: 3 }],
    ),
    say("ok"),
  ]);
  await result;
  const [, asked, given] = model.requests[1]!.messages;
  const ids = asked!.content.map(
    (b) => "id" in b && b.id,
  );
  expect(
    given!.content.map(
      (b) => "tool_use_id" in b && b.tool_use_id,
    ),
  ).toEqual(ids);
});

test("a run without end is stopped", async () => {
  const forever = Array(99).fill(use("double", { n: 1 }));
  const { model, result } = run(forever, { maxTurns: 5 });
  expect(await result).toMatchObject({
    status: "limit",
    turns: 5,
  });
  expect(model.requests).toHaveLength(5);
});

test("tokens are also a limit", async () => {
  const forever = Array(99).fill(use("double", { n: 1 }));
  const { result } = run(forever, { maxTokens: 300 });
  expect(await result).toMatchObject({
    status: "limit",
    turns: 3,
  });
});

test("a truncated answer is not executed", async () => {
  const cut = {
    ...use("save", { text: "x" }),
    stopReason: "max_tokens",
  };
  const { result } = run([cut]);
  expect((await result).status).toBe("failed");
  expect(log).toEqual([]);
});

test("refusing and saying nothing are failures", async () => {
  const no = {
    ...say("I cannot help"),
    stopReason: "refusal",
  };
  expect((await run([no]).result).status).toBe("refused");
  expect((await run([say("")]).result).status).toBe(
    "failed",
  );
});

test("our own errors are not hidden", async () => {
  const { result } = run([use("save", { text: "bug" })]);
  await expect(result).rejects.toThrow("our mistake");
});

test("a permission can be refused", async () => {
  const { model, result } = run(
    [use("save", { text: "a" }), say("ok")],
    {
      beforeTool: async () => ({
        allow: false,
        why: "ask Ada",
      }),
    },
  );
  await result;
  expect(log).toEqual([]);
  expect(lastResults(model.requests[1]!)).toBe(
    "Not allowed: ask Ada",
  );
});

test("cancelling stops the work", async () => {
  const stop = new AbortController();
  const { model, result } = run(
    [use("save", { text: "a" }), say("never")],
    {
      signal: stop.signal,
      onEvent: () => stop.abort(new Error("cancelled")),
    },
  );
  await expect(result).rejects.toThrow("cancelled");
  expect(model.requests).toHaveLength(1);
});
