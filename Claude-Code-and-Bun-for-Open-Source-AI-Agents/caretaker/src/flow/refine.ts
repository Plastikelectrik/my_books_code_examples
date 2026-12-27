export interface Review {
  approved: boolean;
  /** What must change. Empty if it was approved */
  problems: string[];
}

export interface Refined<T> {
  draft: T;
  approved: boolean;
  rounds: number;
  problems: string[];
}

export async function refine<T>(options: {
  write(
    previous: T | null,
    problems: string[],
  ): Promise<T>;
  review(draft: T): Promise<Review>;
  rounds?: number;
}): Promise<Refined<T>> {
  const { write, review, rounds = 3 } = options;
  let draft: T | null = null;
  let problems: string[] = [];
  for (let round = 1; ; round++) {
    draft = await write(draft, problems);
    const result = await review(draft);
    problems = result.problems;
    if (result.approved || round === rounds) {
      const { approved } = result;
      return { draft, approved, rounds: round, problems };
    }
  }
}
