import type { Point, Series } from "./sources";

export interface Onset {
  service: string;
  metric: string;
  at: number;
  /** What was normal, and what it reached */
  normal: number;
  worst: number;
}

const median = (values: number[]) => {
  const sorted = values.toSorted((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
};

/** The first of three points in a row far from normal */
export function onset(
  points: Point[],
  calm: number,
): Point | null {
  const before = points
    .filter((p) => p.at < calm)
    .map((p) => p.value);
  if (before.length < 5) return null; // what is normal?
  const center = median(before);
  const spread = median(
    before.map((v) => Math.abs(v - center)),
  );
  // A flat series has a spread of zero: any noise would jump
  const limit =
    6 * Math.max(spread, Math.abs(center) * 0.05, 0.001);
  let row = 0;
  for (const [i, p] of points.entries()) {
    const isFar =
      p.at >= calm && Math.abs(p.value - center) > limit;
    row = isFar ? row + 1 : 0;
    if (row === 3) return points[i - 2]!;
  }
  return null;
}

/** All of them, from the first to the last */
export function timeline(
  series: Series[],
  calm: number,
): Onset[] {
  return series
    .flatMap(({ service, metric, points }): Onset[] => {
      const first = onset(points, calm);
      if (!first) return [];
      const usual = points.filter((p) => p.at < calm);
      const normal = median(usual.map((p) => p.value));
      const after = points.filter(
        (p) => p.at >= first.at,
      );
      const worst = after.reduce((a, b) =>
        Math.abs(b.value - normal) >
        Math.abs(a.value - normal)
          ? b
          : a,
      );
      return [
        {
          service,
          metric,
          at: first.at,
          normal,
          worst: worst.value,
        },
      ];
    })
    .sort((a, b) => a.at - b.at);
}
