import { expect, test } from "bun:test";
import { s } from "../src/agent/schema";
import { triage } from "../src/caretaker/triage";
import { NoAnswer, ask } from "../src/flow/ask";
import { pool } from "../src/flow/pool";
import { refine } from "../src/flow/refine";
import { vote } from "../src/flow/vote";
import {
  OverBudget,
  withBudget,
} from "../src/model/budget";
import {
  fakeModel,
  lastResults,
  say,
  use,
} from "../src/model/fake";

const answer = s.object({
  size: s.integer("size", 1, 9),
});
const question = { system: "", text: "?", answer };

test("asks again, explaining what was wrong", async () => {
  const model = fakeModel([
    say("It is a 5"),
    use("answer", { size: 50 }),
    use("answer", { size: 5 }),
  ]);
  expect(await ask(model, question)).toEqual({ size: 5 });
  expect(lastResults(model.requests[2]!)).toContain(
    "must be an integer from 1 to 9",
  );
});

test("gives up after several attempts", async () => {
  const model = fakeModel(Array(3).fill(say("five")));
  await expect(ask(model, question)).rejects.toThrow(
    NoAnswer,
  );
});

test("respects the limit and the order", async () => {
  let running = 0;
  let most = 0;
  const results = await pool(
    [30, 10, 0, 20],
    2,
    async (ms) => {
      most = Math.max(most, ++running);
      await Bun.sleep(ms);
      running--;
      if (ms === 0) throw new Error("zero");
      return ms;
    },
  );
  expect(most).toBe(2);
  expect(
    results.map((r) => (r.ok ? r.value : null)),
  ).toEqual([30, 10, null, 20]);
});

test("a tie has no winner", async () => {
  const say = (x: "a" | "b") => async () => x;
  const clear = await vote([
    say("a"),
    say("a"),
    say("b"),
  ]);
  expect(clear.winner).toBe("a");
  expect(clear.agreement).toBeCloseTo(2 / 3);
  expect(
    (await vote([say("a"), say("b")])).winner,
  ).toBeNull();
});

test("the review ends, approved or not", async () => {
  const run = (enough: number) =>
    refine<number>({
      write: async (previous) => (previous ?? 0) + 1,
      review: async (n) => ({
        approved: n >= enough,
        problems: n >= enough ? [] : ["too small"],
      }),
    });
  expect(await run(2)).toMatchObject({
    draft: 2,
    approved: true,
  });
  expect(await run(9)).toMatchObject({
    rounds: 3,
    approved: false,
  });
});

test("everybody shares the budget", async () => {
  const model = withBudget(
    fakeModel(Array(9).fill(say("a"))),
    400,
  );
  const request = { system: "", messages: [] };
  const results = await pool([1, 2, 3, 4, 5], 1, () =>
    model.complete(request),
  );
  // Each call weighs 100 + 10 * 5
  expect(results.map((r) => r.ok)).toEqual([
    true,
    true,
    true,
    false,
    false,
  ]);
  await expect(model.complete(request)).rejects.toThrow(
    OverBudget,
  );
});

const issue = {
  number: 1,
  title: "t",
  body: "b",
  author: "a",
};
const form = (kind: string, ...missing: string[]) =>
  use("answer", { kind, missing });

test("three equal answers: there is no doubt", async () => {
  const model = fakeModel([
    form("bug", "version"),
    form("bug", "version", "steps"),
    form("bug"),
  ]);
  expect(await triage(model, issue)).toEqual({
    kind: "bug",
    missing: ["version"],
    doubtful: false,
  });
});

test("one suspicion of security is enough", async () => {
  const model = fakeModel([
    form("bug"),
    form("security"),
    form("bug"),
  ]);
  expect(await triage(model, issue)).toMatchObject({
    kind: "security",
    doubtful: true,
  });
});

test("three different answers: a person decides", async () => {
  const model = fakeModel([
    form("bug"),
    form("idea"),
    form("spam"),
  ]);
  expect(await triage(model, issue)).toMatchObject({
    kind: "unclear",
    doubtful: true,
  });
});
