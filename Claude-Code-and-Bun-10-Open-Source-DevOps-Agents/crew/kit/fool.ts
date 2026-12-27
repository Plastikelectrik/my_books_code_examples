import type { Ask, Engine } from "./engine";
import type { From, Shape } from "./shape";

/** Repeatable chance: the same seed gives the same sequence */
export function dice(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x9e3779b9) | 0;
    let t = state ^ (state >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t = t ^ (t >>> 15);
    t = Math.imul(t, 0x735a2d97);
    return ((t ^ (t >>> 15)) >>> 0) / 2 ** 32;
  };
}

const TEXTS = [
  "",
  "yes",
  "E1",
  "E99",
  "../../etc/passwd",
  "$(reboot)",
  "`; DROP TABLE runs; --",
  "<script>alert(1)</script>",
  "main",
  "0.0.0",
  "🙂".repeat(300),
];

export function nonsense(
  shape: Shape,
  roll: () => number,
): unknown {
  const pick = <T>(list: readonly T[]) =>
    list[Math.floor(roll() * list.length)]!;
  switch (shape.type) {
    case "string":
      return pick(shape.enum ?? TEXTS);
    case "boolean":
      return roll() < 0.5;
    case "integer": {
      const { min = -5, max = 1_000_000 } = shape;
      return pick([
        min,
        max,
        Math.floor((min + max) / 2),
      ]);
    }
    case "array": {
      const length = Math.min(
        pick([0, 1, 3]),
        shape.max ?? 50,
      );
      return Array.from({ length }, () =>
        nonsense(shape.items, roll),
      );
    }
    case "object":
      return Object.fromEntries(
        Object.entries(shape.fields).map(([name, s]) => [
          name,
          nonsense(s, roll),
        ]),
      );
  }
}

/** Answers anything to everything */
export function foolEngine(seed: number): Engine {
  const roll = dice(seed);
  return {
    name: "fool",
    async ask<const S extends Shape>(job: Ask<S>) {
      const value = nonsense(job.shape, roll) as From<S>;
      return { value, usd: 0, turns: 1, ms: 0 };
    },
  };
}
