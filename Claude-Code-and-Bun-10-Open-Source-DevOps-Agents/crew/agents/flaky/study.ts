import type { Run, Runner } from "./runs";

export interface Flaky {
  id: string;
  /** From 0 to 1 */
  rate: number;
  message: string;
  family: "order" | "time or chance";
  /** Tests that seem to disturb it */
  culprits: string[];
  /** An order with which it failed */
  seed: number;
}

export const needed = (rate: number) =>
  Math.ceil(
    Math.log(0.01) / Math.log(1 - Math.min(rate, 0.99)),
  );

/** Those that were always before in the bad runs, and never
 * in the good ones */
function culprits(
  id: string,
  bad: Run[],
  good: Run[],
): string[] {
  const before = ({ results }: Run) => {
    const at = results.findIndex((r) => r.id === id);
    return new Set(results.slice(0, at).map((r) => r.id));
  };
  const inGood = good.map(before);
  const inBad = bad.map(before);
  return [...(inBad[0] ?? [])].filter(
    (other) =>
      inBad.every((set) => set.has(other)) &&
      inGood.every((set) => !set.has(other)),
  );
}

export async function study(
  runner: Runner,
  times: number,
): Promise<{
  flaky: Flaky[];
  broken: string[];
  runs: Run[];
}> {
  const runs: Run[] = [];
  for (let seed = 1; seed <= times; seed++) {
    runs.push(await runner(seed));
  }
  const ids = new Set(
    runs.flatMap((r) => r.results.map((t) => t.id)),
  );
  const flaky: Flaky[] = [];
  const broken: string[] = [];
  for (const id of ids) {
    const failed = (r: Run) =>
      r.results.some((t) => t.id === id && !t.ok);
    const bad = runs.filter(failed);
    if (bad.length === 0) continue;
    if (bad.length === runs.length) {
      broken.push(id); // it is not flaky: it is a real failure
      continue;
    }
    // The experiment: the same order, five times more
    const { seed } = bad[0]!;
    let again = 0;
    for (let i = 0; i < 5; i++)
      if (failed(await runner(seed))) again++;
    const isOrder = again === 5;
    const good = runs.filter((r) => !failed(r));
    flaky.push({
      id,
      rate: bad.length / runs.length,
      message: bad[0]!.results.find((t) => t.id === id)!
        .message,
      family: isOrder ? "order" : "time or chance",
      culprits: isOrder ? culprits(id, bad, good) : [],
      seed,
    });
  }
  return {
    flaky: flaky.sort((a, b) => b.rate - a.rate),
    broken,
    runs,
  };
}
