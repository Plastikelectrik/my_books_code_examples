import { expect, test } from "bun:test";
import { decide } from "../src/monitor/decide";

/** Random numbers that are always the same for a seed */
function randomFrom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2 ** 31;
    return state / 2 ** 31;
  };
}

test("properties of any history", () => {
  for (let seed = 1; seed <= 2000; seed++) {
    const random = randomFrom(seed);
    const outcomes: boolean[] = []; // newest first
    let isOpen = false;

    for (let i = 0; i < 20; i++) {
      outcomes.unshift(random() < 0.6);
      const decision = decide(outcomes, isOpen);

      // It never opens twice, and never closes what is closed
      if (decision === "open") expect(isOpen).toBe(false);
      if (decision === "close") expect(isOpen).toBe(true);
      if (decision !== "wait")
        isOpen = decision === "open";

      const [last, previous] = outcomes;
      const hint = `seed ${seed}, check ${i}`;
      if (last) expect(isOpen, hint).toBe(false);
      if (last === false && previous === false) {
        expect(isOpen, hint).toBe(true);
      }
    }
  }
});
