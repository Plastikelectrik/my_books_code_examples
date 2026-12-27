/** Runs needed to be 99% sure of seeing it at least once */
const needed = (p: number) =>
  Math.ceil(Math.log(0.01) / Math.log(1 - p));

console.log(
  "fails     runs to see it   missed in 10 runs",
);
for (const p of [0.5, 0.2, 0.05, 0.01]) {
  const missed = Math.round((1 - p) ** 10 * 100);
  console.log(
    `1 in ${1 / p}`.padEnd(10),
    String(needed(p)).padStart(8),
    `${missed}%`.padStart(16),
  );
}
