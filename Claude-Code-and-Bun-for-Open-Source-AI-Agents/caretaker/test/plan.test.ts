import { expect, test } from "bun:test";
import { createPlan } from "../src/agent/plan";
import {
  StuckError,
  createStuckDetector,
} from "../src/agent/stuck";
import { runUntilProved } from "../src/agent/verified";
import { fakeModel, say } from "../src/model/fake";

const { signal } = new AbortController();
const step = (text: string, state: string) => ({
  text,
  state,
});

test("a plan needs exactly one active step", async () => {
  const { tool } = createPlan();
  const tasks = [
    step("a", "active"),
    step("b", "active"),
  ];
  await expect(
    tool.run({ tasks }, { signal }),
  ).rejects.toThrow("2 are active");
});

test("a step that disappears is noticed", async () => {
  const plan = createPlan();
  const update = (tasks: object[]) =>
    plan.tool.run({ tasks }, { signal });
  await update([
    step("fix it", "active"),
    step("test it", "pending"),
  ]);
  const answer = await update([step("fix it", "done")]);
  expect(answer).toContain('"test it" disappeared');
});

const call = (input: unknown) => ({
  type: "tool_use" as const,
  id: "1",
  name: "search",
  input,
});

test("repetition is stopped in two degrees", () => {
  const stuck = createStuckDetector({ warn: 3, stop: 4 });
  const verdicts = [
    stuck.check(call({ a: 1, b: 2 })),
    stuck.check(call({ b: 2, a: 1 })), // the same, reordered
    stuck.check(call({ a: 1, b: 2 })),
  ];
  expect(verdicts.map((v) => v.allow)).toEqual([
    true,
    true,
    false,
  ]);
  expect(() => stuck.check(call({ a: 1, b: 2 }))).toThrow(
    StuckError,
  );
});

test("after a change, repeating is reasonable", () => {
  const stuck = createStuckDetector({ warn: 2 });
  stuck.check(call({}));
  stuck.changed();
  expect(stuck.check(call({})).allow).toBe(true);
});

const work = (
  answers: string[],
  reasons: (string | null)[],
) => {
  const model = fakeModel(answers.map(say));
  const result = runUntilProved({
    model,
    system: "work",
    tools: [],
    task: "fix it",
    async verify() {
      const why = reasons.shift();
      return why ? { ok: false, why } : { ok: true };
    },
  });
  return { model, result };
};

test("continues until it is proved", async () => {
  const { model, result } = work(
    ["done!", "now yes"],
    ["1 test fails", null],
  );
  expect(await result).toMatchObject({
    proved: true,
    attempts: 2,
    text: "now yes",
    turns: 2,
  });
  const last = model.requests[1]!.messages.at(-1)!;
  expect(JSON.stringify(last)).toContain("1 test fails");
});

test("the same failure twice ends the work", async () => {
  const { result } = work(
    ["a", "b", "c"],
    ["x", "x", null],
  );
  expect(await result).toMatchObject({
    proved: false,
    attempts: 2,
    text: "No progress: x",
  });
});
