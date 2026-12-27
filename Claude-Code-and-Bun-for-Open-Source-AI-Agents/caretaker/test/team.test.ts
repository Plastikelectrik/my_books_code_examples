import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { delegateTool } from "../src/flow/delegate";
import { falseEvidence } from "../src/flow/evidence";
import { runWorker } from "../src/flow/worker";
import { withBudget } from "../src/model/budget";
import { fakeModel, say, use } from "../src/model/fake";
import { type Model, NO_USAGE } from "../src/model/types";
import { openWorkspace } from "../src/tools/workspace";

const signal = new AbortController().signal;
const reader = {
  purpose: "reads",
  system: "",
  tools: () => [],
};
const workers = { reader };
const brief =
  "Look for the place where dates are read. ".repeat(3);
const report = use("report", {
  answer: "yes",
  evidence: [],
  gaps: ["the folder old"],
});

test("without a report, it has not finished", async () => {
  const model = fakeModel([say("All good!")]);
  const result = await runWorker(reader, model, brief);
  expect(result.finished).toBe(false);
  expect(result.gaps).toEqual([
    "everything that was requested",
  ]);
});

test("the gaps reach the orchestrator", async () => {
  const model = fakeModel([report, say("bye")]);
  const tool = delegateTool({ model, workers });
  const text = await tool.run(
    { worker: "reader", brief },
    { signal },
  );
  expect(text).toContain(
    "Not checked:\n- the folder old",
  );
});

test("a worker cannot create others", async () => {
  const model = fakeModel([report, say("bye")]);
  const tool = delegateTool({ model, workers });
  await tool.run({ worker: "reader", brief }, { signal });
  const names = model.requests[0]!.tools!.map(
    (t) => t.name,
  );
  expect(names).toEqual(["report"]);
});

test("refuses short briefs, and too many", async () => {
  const model = fakeModel([report, say("bye")]);
  const tool = delegateTool({
    model,
    workers,
    maxWorkers: 1,
  });
  const call = (text: string) =>
    tool.run(
      { worker: "reader", brief: text },
      { signal },
    );
  await expect(call("look")).rejects.toThrow("too short");
  await call(brief);
  await expect(call(brief)).rejects.toThrow(
    "No more workers",
  );
});

test("no more than two at the same time", async () => {
  let running = 0;
  let most = 0;
  const slow: Model = {
    name: "slow",
    async complete() {
      most = Math.max(most, ++running);
      await Bun.sleep(5);
      running--;
      return {
        content: [{ type: "text", text: "done" }],
        stopReason: "end_turn",
        usage: NO_USAGE,
      };
    },
  };
  const tool = delegateTool({
    model: slow,
    workers,
    atOnce: 2,
  });
  await Promise.all(
    Array.from({ length: 6 }, () =>
      tool.run({ worker: "reader", brief }, { signal }),
    ),
  );
  expect(most).toBe(2);
});

test("the workers spend from the same purse", async () => {
  const model = withBudget(
    fakeModel(Array(9).fill(report)),
    400,
  );
  const tool = delegateTool({ model, workers });
  const run = tool.run(
    { worker: "reader", brief },
    { signal },
  );
  await expect(run).rejects.toThrow("budget");
});

test("detects evidence that cannot be true", async () => {
  const root = await mkdtemp("/tmp/evidence-");
  await Bun.write(`${root}/a.ts`, "one\ntwo\n");
  const wrong = await falseEvidence(openWorkspace(root), [
    "a.ts:2",
    "a.ts:90",
    "b.ts:1",
    "../x.ts",
    "I am sure",
  ]);
  expect(wrong.map((w) => w.split(" (")[0])).toEqual([
    "a.ts:90",
    "b.ts:1",
    "../x.ts",
    "I am sure",
  ]);
});
