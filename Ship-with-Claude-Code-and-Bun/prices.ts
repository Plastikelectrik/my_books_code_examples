export interface Price {
  product: string;
  cents: number;
}

export function parsePrices(text: string): Price[] {
  return text.split("\n").map((line) => {
    const [product, amount] = line.split(";");
    return {
      product: product!,
      cents: Number(amount) * 100,
    };
  });
}
