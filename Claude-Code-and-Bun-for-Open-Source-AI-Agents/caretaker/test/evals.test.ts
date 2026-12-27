import { expect, test } from "bun:test";
import cases from "../evals/triage.json";
import { KINDS } from "../src/caretaker/triage";
import {
  compareWithPerson,
  createJudge,
} from "../src/evals/judge";
import { report } from "../src/evals/report";
import { signTest, wilson } from "../src/evals/stats";
import { runSuite } from "../src/evals/suite";
import { fakeModel, use } from "../src/model/fake";

test("the cases are well formed", () => {
  const ids = cases.map((c) => c.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const { kind } of cases) {
    expect(KINDS as readonly string[]).toContain(kind);
  }
});

test("the statistics give known values", () => {
  const { low, high } = wilson(8, 10);
  expect(low).toBeCloseTo(0.49, 2);
  expect(high).toBeCloseTo(0.943, 2);
  expect(signTest(5, 0)).toBeCloseTo(2 / 32);
  expect(signTest(3, 3)).toBe(1);
});

test("an error is a failure, and is counted", async () => {
  let n = 0;
  const results = await runSuite(
    {
      name: "x",
      cases: [
        { id: "good", tags: ["a"] },
        { id: "bad", tags: ["a"] },
        { id: "sometimes", tags: ["b"] },
      ],
      async run({ id }) {
        if (id === "bad") throw new Error("down");
        return id === "good" || n++ % 2 === 0;
      },
      grade: (_, pass) => ({ pass, why: "no" }),
    },
    { repeat: 4, atOnce: 1 },
  );
  const text = report("x", results);
  expect(text).toContain("never     bad: error: down");
  expect(text).toContain("sometimes sometimes: 2/4");
  expect(text).toContain("BROKEN    4 attempts");
});

test("an invented quote does not convince", async () => {
  const yes = (quote: string) =>
    use("answer", { quote, verdict: "yes" });
  const judge = createJudge(
    fakeModel([yes("fixed in 2.2"), yes("fixed in 9.9")]),
    ["It says in which version it is fixed"],
  );
  const text = "It is fixed in 2.2.";
  expect((await judge("When?", text)).pass).toBe(true);
  expect((await judge("When?", text)).pass).toBe(false);
});

test("counts the dangerous mistakes of a judge", () => {
  const result = compareWithPerson([
    { judge: true, person: true },
    { judge: true, person: false },
    { judge: false, person: false },
    { judge: false, person: true },
  ]);
  expect(result).toEqual({
    agreement: 0.5,
    falseApprovals: 1,
    falseAlarms: 1,
  });
});
