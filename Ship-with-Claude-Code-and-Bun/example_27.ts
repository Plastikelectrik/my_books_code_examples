function before(list: string[]): string[] {
  return list.filter(
    (item, i) =>
      list.indexOf(item) !== i &&
      list.indexOf(item, list.indexOf(item) + 1) === i,
  );
}

function after(list: string[]): string[] {
  const times = new Map<string, number>();
  const repeated: string[] = [];
  for (const item of list) {
    const n = (times.get(item) ?? 0) + 1;
    times.set(item, n);
    if (n === 2) repeated.push(item); // only the second time
  }
  return repeated;
}

const list = Array.from(
  { length: 20_000 },
  (_, i) => `item-${(i * 7919) % 15_000}`,
);
const measure = (work: () => unknown) => {
  const start = performance.now();
  work();
  return performance.now() - start;
};
const a = measure(() => before(list));
const b = measure(() => after(list));
console.log("ten times faster:", a / b > 10);
console.log(
  "identical:",
  Bun.deepEquals(before(list), after(list)),
);
console.log("repeated:", after(list).length);
