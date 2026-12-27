async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]!);
    }
  }

  await Promise.all(
    Array.from({ length: limit }, worker),
  );
  return results;
}

let active = 0;
let peak = 0;
const out = await mapLimit(
  [1, 2, 3, 4, 5, 6],
  2,
  async (n) => {
    peak = Math.max(peak, ++active);
    await Bun.sleep(10);
    active--;
    return n * n;
  },
);

console.log(out, "peak:", peak);
