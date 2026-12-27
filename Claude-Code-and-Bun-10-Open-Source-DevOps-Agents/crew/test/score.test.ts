import { expect, test } from "bun:test";
import { type Record, nextLevel } from "../tools/ladder";
import {
  type Mark,
  score,
  summary,
  verdictOf,
} from "../tools/score";
import { worth } from "../tools/worth";

const marked = (...marks: Mark[]) => ({
  name: "",
  tags: [],
  marks,
  usd: 0,
});

test("one mistake in three attempts is a mistake", () => {
  expect(
    verdictOf(marked("right", "right", "wrong")),
  ).toBe("wrong");
  expect(
    verdictOf(marked("right", "silent", "right")),
  ).toBe("silent");
  expect(verdictOf(marked("right", "right"))).toBe(
    "right",
  );
});

test("being silent, when it is right, counts", async () => {
  const cases = [
    { name: "a", kinds: ["unknown"], tags: [] },
  ];
  const attempt = async () => ({
    kind: "unknown",
    usd: 0.5,
  });
  const scores = await score(cases, attempt, 4);
  expect(summary(scores)).toEqual({
    right: 1,
    silent: 0,
    wrong: 0,
    usdEach: 0.5,
  });
});

test("the limit is where it stops being worth it", () => {
  const e = {
    right: 0.7,
    silent: 0.1,
    wrong: 0,
    usdEach: 0,
    byHand: 20,
    toCheck: 2,
    damage: 60,
    perMonth: 10,
    usdHour: 60,
  };
  const { limit } = worth(e);
  expect(worth({ ...e, wrong: limit }).hours).toBeCloseTo(
    0,
  );
});

const good: Record = {
  level: "tell",
  days: 20,
  answers: 100,
  wrong: 0,
  refused: 3,
  incident: false,
};
test.each([
  ["it goes up", {}, "propose"],
  [
    "an incident returns it to the shadow",
    { incident: true },
    "shadow",
  ],
  ["too many mistakes", { wrong: 15 }, "shadow"],
  ["too early", { days: 5 }, "tell"],
  ["too few answers", { answers: 12 }, "tell"],
  [
    "30 perfect ones are not enough",
    { answers: 30 },
    "tell",
  ],
  ["often corrected", { refused: 40 }, "tell"],
  [
    "at the top",
    { level: "act if approved" },
    "act if approved",
  ],
])("%s", (_, change, to) => {
  expect(
    nextLevel({ ...good, ...change } as Record).to,
  ).toBe(to as never);
});
