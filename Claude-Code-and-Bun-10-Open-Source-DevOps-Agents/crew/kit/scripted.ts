import type { Ask, Engine } from "./engine";
import { type From, type Shape, faults } from "./shape";

type Job = Ask<Shape>;
export type Line = unknown | ((job: Job) => unknown);

export interface Scripted extends Engine {
  /** Everything that it was asked */
  jobs: Job[];
}

export function scriptedEngine(
  ...lines: Line[]
): Scripted {
  const jobs: Job[] = [];
  return {
    name: "scripted",
    jobs,
    async ask<const S extends Shape>(job: Ask<S>) {
      jobs.push(job);
      if (jobs.length > lines.length) {
        throw new Error(
          `Question ${jobs.length} was not expected`,
        );
      }
      const line = lines[jobs.length - 1];
      const value =
        typeof line === "function"
          ? await (line as (job: Job) => unknown)(job)
          : line;
      if (value instanceof Error) throw value;
      // A script with an impossible answer would prove nothing
      const wrong = faults(job.shape, value);
      if (wrong.length > 0) {
        throw new Error(
          `The script is wrong: ${wrong.join("; ")}`,
        );
      }
      return {
        value: value as From<S>,
        usd: 0.01,
        turns: 1,
        ms: 1,
      };
    },
  };
}
