async function retry<T>(
  fn: () => Promise<T>,
  times = 4,
  base = 10,
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= times) throw error;
      const wait = Math.min(5000, base * 2 ** attempt);
      await Bun.sleep(wait * (0.5 + Math.random() / 2));
    }
  }
}

let calls = 0;
const result = await retry(async () => {
  if (++calls < 3) throw new Error("temporary failure");
  return "done";
});
console.log(result, "after", calls, "calls");
