export type Mark = "right" | "silent" | "wrong";

export interface Score {
  name: string;
  tags: string[];
  marks: Mark[];
  usd: number;
}
export interface Attempt {
  kind: string;
  usd: number;
}

export async function score<
  C extends {
    name: string;
    kinds: string[];
    tags: string[];
  },
>(
  cases: C[],
  attempt: (input: C) => Promise<Attempt>,
  times = 3,
): Promise<Score[]> {
  const scores: Score[] = [];
  for (const input of cases) {
    const marks: Mark[] = [];
    let usd = 0;
    for (let i = 0; i < times; i++) {
      const { kind, usd: cost } = await attempt(input);
      usd += cost;
      marks.push(
        input.kinds.includes(kind)
          ? "right"
          : kind === "unknown"
            ? "silent"
            : "wrong",
      );
    }
    scores.push({
      name: input.name,
      tags: input.tags,
      marks,
      usd,
    });
  }
  return scores;
}

/** Wrong once is wrong. Right means right every time */
export function verdictOf({ marks }: Score): Mark {
  if (marks.includes("wrong")) return "wrong";
  return marks.every((m) => m === "right")
    ? "right"
    : "silent";
}

export function summary(scores: Score[]) {
  const count = (mark: Mark) =>
    scores.filter((s) => verdictOf(s) === mark).length;
  const attempts = scores.reduce(
    (n, s) => n + s.marks.length,
    0,
  );
  const usd = scores.reduce((n, s) => n + s.usd, 0);
  return {
    right: count("right"),
    silent: count("silent"),
    wrong: count("wrong"),
    usdEach: attempts ? usd / attempts : 0,
  };
}
