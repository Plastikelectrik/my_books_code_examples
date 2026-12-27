/** Probability that the majority of n is right */
function majority(n: number, right: number): number {
  let total = 0;
  for (let k = Math.floor(n / 2) + 1; k <= n; k++) {
    let ways = 1;
    for (let i = 0; i < k; i++)
      ways = (ways * (n - i)) / (i + 1);
    total += ways * right ** k * (1 - right) ** (n - k);
  }
  return total;
}
const show = (p: number) =>
  `${(p * 100).toFixed(1)}%`.padStart(7);

console.log("alone   3 votes  5 votes");
for (const right of [0.9, 0.7, 0.55, 0.4]) {
  const row = [1, 3, 5].map((n) =>
    show(majority(n, right)),
  );
  console.log(row.join("  "));
}
