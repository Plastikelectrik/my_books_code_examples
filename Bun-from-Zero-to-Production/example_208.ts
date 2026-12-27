export async function save(total: number) {
  await Bun.write("total.txt", String(total));
}

export async function sum(prices: number[]) {
  let result = 0;
  for (const price of prices) {
    result += price;
  }
  await save(result);
  return result;
}

if ((await sum([1, 2])) === 3) console.log("three");
