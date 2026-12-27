async function sumInChunks(
  total: number,
  chunk = 100_000,
) {
  let sum = 0;
  let pauses = 0;
  for (let i = 0; i < total; i++) {
    sum += i;
    if (i % chunk === chunk - 1) {
      pauses++;
      await Bun.sleep(0); // give other tasks a turn
    }
  }
  return { sum, pauses };
}

console.log(await sumInChunks(1_000_000));
