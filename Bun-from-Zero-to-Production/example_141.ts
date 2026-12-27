function percentile(values: number[], p: number) {
  const sorted = values.toSorted((a, b) => a - b);
  const index = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.max(0, index)]!;
}

const times = [
  ...Array<number>(95).fill(10),
  ...Array<number>(5).fill(1000),
];
const average =
  times.reduce((a, b) => a + b) / times.length;

console.log("average:", average, "ms");
console.log("p50:    ", percentile(times, 50), "ms");
console.log("p95:    ", percentile(times, 95), "ms");
console.log("p99:    ", percentile(times, 99), "ms");
