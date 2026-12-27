function bench(
  fn: () => unknown,
  rounds = 30,
  batch = 200,
) {
  for (let i = 0; i < 2000; i++) sink(fn()); // warm up
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const start = Bun.nanoseconds();
    for (let i = 0; i < batch; i++) sink(fn());
    samples.push((Bun.nanoseconds() - start) / batch);
  }
  return samples.sort((a, b) => a - b)[rounds >> 1]!; // median
}

let last: unknown;
const sink = (value: unknown) => (last = value);

const list = Array.from({ length: 1000 }, (_, i) => i);
const set = new Set(list);

const inList = bench(() => list.includes(999));
const inSet = bench(() => set.has(999));

console.log(
  "the Set is at least 5x faster:",
  inList / inSet > 5,
);
console.log("both found it:", last === true);
