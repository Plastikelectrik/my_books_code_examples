import {
  percent,
  signTest,
  wilson,
} from "./caretaker/src/evals/stats";

console.log("right    seen   could be");
for (const [passed, total] of [
  [3, 3],
  [17, 20],
  [85, 100],
  [850, 1000],
] as const) {
  const { rate, low, high } = wilson(passed, total);
  console.log(
    `${passed}/${total}`.padEnd(8),
    percent(rate).padStart(4),
    `  ${percent(low)} to ${percent(high)}`,
  );
}
console.log("\nbetter  worse  would be luck");
for (const [better, worse] of [
  [3, 1],
  [6, 1],
  [10, 1],
  [30, 20],
] as const) {
  console.log(
    String(better).padStart(6),
    String(worse).padStart(6),
    percent(signTest(better, worse)).padStart(9),
  );
}
