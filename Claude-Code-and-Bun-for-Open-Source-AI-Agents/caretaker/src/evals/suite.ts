import { pool } from "../flow/pool";

export interface Case {
  id: string;
  tags: string[];
}

export interface Grade {
  pass: boolean;
  why: string;
}

export interface Suite<C extends Case, O> {
  name: string;
  cases: C[];
  /** What we want to measure */
  run(input: C): Promise<O>;
  grade(input: C, output: O): Grade | Promise<Grade>;
}

export interface CaseResult {
  id: string;
  tags: string[];
  grades: Grade[];
  /** Attempts that ended with an error of the program */
  broken: number;
}

export async function runSuite<C extends Case, O>(
  suite: Suite<C, O>,
  options: { repeat?: number; atOnce?: number } = {},
): Promise<CaseResult[]> {
  const { repeat = 5, atOnce = 4 } = options;
  const jobs = suite.cases.flatMap((input) =>
    Array.from({ length: repeat }, () => input),
  );
  const done = await pool(jobs, atOnce, async (input) =>
    suite.grade(input, await suite.run(input)),
  );
  return suite.cases.map((input, i) => {
    const mine = done.slice(i * repeat, (i + 1) * repeat);
    return {
      id: input.id,
      tags: input.tags,
      grades: mine.map((r) =>
        r.ok
          ? r.value
          : {
              pass: false,
              why: `error: ${r.error.message}`,
            },
      ),
      broken: mine.filter((r) => !r.ok).length,
    };
  });
}
