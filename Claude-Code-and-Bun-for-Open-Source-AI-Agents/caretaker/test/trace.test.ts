import { expect, test } from "bun:test";
import { runAgent } from "../src/agent/loop";
import { s } from "../src/agent/schema";
import { ToolError, defineTool } from "../src/agent/tool";
import { fakeModel, say, use } from "../src/model/fake";
import { requestAt } from "../src/trace/rewind";
import { health } from "../src/trace/stats";
import {
  type TraceEvent,
  createTrace,
} from "../src/trace/trace";
import { cost } from "../src/trace/view";

const echo = defineTool({
  name: "echo",
  description: "",
  input: s.object({ text: s.string("text") }),
  run({ text }) {
    if (text === "bad") throw new ToolError("bad text");
    return `echo ${text}`;
  },
});

async function record(secrets: string[] = []) {
  const lines: string[] = [];
  const trace = createTrace({
    write: (line) => lines.push(line),
    secrets,
  });
  const model = fakeModel([
    use("echo", { text: 'my "key" 123' }),
    use("echo", { text: "bad" }),
    say("done"),
  ]);
  const result = await runAgent({
    model: trace.model(model),
    tools: trace.tools([echo]),
    system: "S",
    task: "T",
  });
  trace.save({ type: "end", ...result });
  const events = lines.map(
    (l) => JSON.parse(l) as TraceEvent,
  );
  return { lines, events, model };
}

test("each turn saves only what is new", async () => {
  const { events, model } = await record();
  const turns = events.filter((e) => e.type === "model");
  expect(
    turns.map((t) => [t.keep, t.add.length]),
  ).toEqual([
    [0, 1],
    [1, 2],
    [3, 2],
  ]);
  // And it is enough to rebuild any moment exactly
  for (const turn of [1, 2, 3]) {
    const { system, messages } =
      model.requests[turn - 1]!;
    expect(requestAt(events, turn)).toEqual({
      system,
      messages,
    });
  }
});

test("a secret never reaches the disk", async () => {
  const { lines } = await record(['my "key" 123']);
  expect(lines.join()).not.toContain("123");
  expect(lines.join()).toContain("[secret]");
});

test("calculates the cost with the prices given", () => {
  const usage = {
    input: 1000,
    output: 100,
    cacheRead: 9000,
    cacheWrite: 0,
  };
  const price = { input: 1, output: 5, cacheRead: 0.1 };
  expect(cost(usage, price)).toBeCloseTo(0.0024);
});

test("counts how the runs ended", async () => {
  const { events } = await record();
  const summary = health([
    events,
    events,
    events.slice(0, 2),
  ]);
  expect(summary).toMatchObject({
    runs: 3,
    status: { done: 2, interrupted: 1 },
    turns: { typical: 3 },
    tools: [{ name: "echo", errors: 2 }],
  });
});
