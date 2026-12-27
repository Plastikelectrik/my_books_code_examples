export interface Rate {
  rate: number;
  low: number;
  high: number;
}

/** Interval of Wilson, with a confidence of 95% */
export function wilson(
  passed: number,
  total: number,
): Rate {
  if (total === 0) return { rate: 0, low: 0, high: 1 };
  const z = 1.96;
  const rate = passed / total;
  const z2 = z * z;
  const center =
    (rate + z2 / (2 * total)) / (1 + z2 / total);
  const half =
    (z / (1 + z2 / total)) *
    Math.sqrt(
      (rate * (1 - rate)) / total +
        z2 / (4 * total * total),
    );
  return {
    rate,
    low: Math.max(0, center - half),
    high: Math.min(1, center + half),
  };
}

/**
 * Two versions, the same cases. Only those that change count.
 * Returns the probability of a difference like this one if
 * both were equally good: below 0.05, it is hard to believe.
 */
export function signTest(
  better: number,
  worse: number,
): number {
  const n = better + worse;
  if (n === 0) return 1;
  let ways = 1; // combinations of n in groups of k
  let tail = 0;
  for (let k = 0; k <= Math.min(better, worse); k++) {
    tail += ways;
    ways = (ways * (n - k)) / (k + 1);
  }
  return Math.min(1, (2 * tail) / 2 ** n);
}

export const percent = (n: number) =>
  `${Math.round(n * 100)}%`;
