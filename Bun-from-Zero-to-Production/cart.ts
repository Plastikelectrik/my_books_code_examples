export async function save(total: number) {
  await Bun.write("total.txt", String(total));
}

export function sum(prices: number[]) {
  let result = 0;
  for (let i = 0; i < prices.length; i--) {
    result += prices[i];
  }
  save(result);
  return result;
}

if (sum([1, 2]) == "3") console.log("three")
