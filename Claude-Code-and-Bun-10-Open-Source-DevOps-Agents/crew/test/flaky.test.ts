import { expect, test } from "bun:test";
import { judge, tricks } from "../agents/flaky/hunter";
import {
  type Run,
  type Runner,
  readJUnit,
} from "../agents/flaky/runs";
import { needed, study } from "../agents/flaky/study";

/** A run in which "victim" fails if "bully" goes first */
const ordered: Runner = async (seed) => {
  const order = [
    ["victim", "bully", "other"],
    ["bully", "other", "victim"],
    ["other", "victim", "bully"],
    ["other", "bully", "victim"],
  ][seed % 4]!;
  const isHurt =
    order.indexOf("bully") < order.indexOf("victim");
  return {
    seed,
    assertions: 3,
    results: order.map((id) => ({
      id,
      ok: id !== "victim" || !isHurt,
      message: "",
    })),
  };
};

test("finds the family and the culprit", async () => {
  const { flaky, broken } = await study(ordered, 8);
  expect(broken).toEqual([]);
  expect(flaky).toMatchObject([
    {
      id: "victim",
      rate: 0.5,
      family: "order",
      culprits: ["bully"],
    },
  ]);
});

test("recognizes what is not about the order", async () => {
  let n = 0;
  const { flaky } = await study(async (seed) => {
    const ok = ++n % 3 !== 0;
    const results = [
      { id: "clock", ok, message: "late" },
    ];
    return { seed, assertions: 1, results };
  }, 9);
  expect(flaky[0]).toMatchObject({
    family: "time or chance",
    culprits: [],
  });
});

test("what always fails is not flaky", async () => {
  const results = [{ id: "x", ok: false, message: "" }];
  const { flaky, broken } = await study(
    async (seed) => ({ seed, assertions: 1, results }),
    5,
  );
  expect([flaky, broken]).toEqual([[], ["x"]]);
});

test("reads the results in the order of execution", () => {
  const xml = `<testsuites assertions="4">
<testcase name="b &gt; 1" classname="s" file="a.test.ts" />
<testcase name="a" file="a.test.ts">
  <failure message="Expected: 1&#10;Received: 2">x</failure>
</testcase>
<testcase name="c" file="a.test.ts"><skipped /></testcase>
</testsuites>`;
  const { results, assertions } = readJUnit(xml, 1);
  expect(assertions).toBe(4);
  expect(results).toEqual([
    {
      id: "a.test.ts > s > b > 1",
      ok: true,
      message: "",
    },
    {
      id: "a.test.ts > a",
      ok: false,
      message: "Expected: 1\nReceived: 2",
    },
  ]);
});

const patch = (line: string) =>
  `diff --git a/x.test.ts b/x.test.ts
@@ -1 +1,2 @@
 import "bun:test";
+${line}
`;

test.each([
  ['test.skip("a", f)', "turns off"],
  ['test("a", f, { retry: 3 })', "repeats"],
  ["await Bun.sleep(500);", "delay"],
  ['test("a", f, { timeout: 9000 })', "limit"],
])("knows the trick %s", (line, why) => {
  expect(tricks(patch(line)).join()).toContain(why);
});

const target = {
  id: "victim",
  rate: 0.5,
  message: "",
  family: "order" as const,
  culprits: [],
  seed: 1,
};
const fixed =
  (change: Partial<Run> = {}): Runner =>
  async (seed) => ({
    seed,
    assertions: 3,
    results: [{ id: "victim", ok: true, message: "" }],
    ...change,
  });

test.each([
  ["", fixed(), "nothing was changed"],
  [patch("x"), fixed({ results: [] }), "disappeared"],
  [patch("x"), fixed({ assertions: 2 }), "checks less"],
  [patch("x"), ordered, "fails with the seed 1"],
])(
  "the judge refuses it (%#)",
  async (diff, runner, why) => {
    const verdict = await judge(target, diff, 3, runner);
    expect(verdict.ok).toBe(false);
    expect(verdict.why).toContain(why);
  },
);

test("the judge demands enough repetitions", async () => {
  const seeds = new Set<number>();
  const runner: Runner = (seed) => {
    seeds.add(seed);
    return fixed()(seed);
  };
  const verdict = await judge(
    target,
    patch("x"),
    3,
    runner,
  );
  expect(verdict.ok).toBe(true);
  expect(seeds.size).toBe(needed(0.5) + 1);
});
