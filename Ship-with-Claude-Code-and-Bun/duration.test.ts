import { expect, test } from "bun:test";

const UNITS = [
  ["d", 86_400],
  ["h", 3600],
  ["min", 60],
  ["s", 1],
] as const;

/** At most two units, without rounding up */
export function formatDuration(seconds: number): string {
  const first = UNITS.findIndex(
    ([, size]) => seconds >= size,
  );
  if (first === -1) return "0 s";
  const parts: string[] = [];
  let rest = seconds;
  for (const [unit, size] of UNITS.slice(
    first,
    first + 2,
  )) {
    const amount = Math.floor(rest / size);
    // Seconds are noise next to minutes
    if (unit === "s" && parts.length > 0) break;
    if (amount > 0) parts.push(`${amount} ${unit}`);
    rest %= size;
  }
  return parts.join(" ");
}

test.each([
  [0, "0 s"],
  [45, "45 s"],
  [60, "1 min"],
  [3599, "59 min"],
  [3600, "1 h"],
  [5400, "1 h 30 min"],
  [100_000, "1 d 3 h"],
])("%d seconds", (seconds, expected) => {
  expect(formatDuration(seconds)).toBe(expected);
});
