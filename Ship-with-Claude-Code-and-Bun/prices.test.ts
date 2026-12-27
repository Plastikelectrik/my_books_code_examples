import { expect, test } from "bun:test";
import type { Price } from "./prices";

const LINE = /^([^;]+);\s*(\d+)(?:[.,](\d{1,2}))?\s*$/;

export function parsePrices(text: string): Price[] {
  const prices: Price[] = [];
  for (const [i, line] of text.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const match = LINE.exec(line);
    if (!match) {
      throw new Error(
        `Line ${i + 1} is not valid: "${line}"`,
      );
    }
    const [, product, units, decimals = ""] = match;
    prices.push({
      product: product!.trim(),
      // Text to integer: 4.35 * 100 is not 435
      cents: Number(units! + decimals.padEnd(2, "0")),
    });
  }
  return prices;
}

test("reads both decimal separators", () => {
  expect(
    parsePrices("Coffee;4.35\nTé verde;12,90\n"),
  ).toEqual([
    { product: "Coffee", cents: 435 },
    { product: "Té verde", cents: 1290 },
  ]);
});

test.each([
  ["A;5", 500],
  ["A;5.5", 550],
  ["A;0.07", 7],
  ["A;1.10\r", 110],
])("%p", (line, cents) => {
  expect(parsePrices(line)[0]!.cents).toBe(cents);
});

test.each(["A;", "A;1.234,56", "A;free", "no separator"])(
  "refuses %p",
  (line) => {
    expect(() => parsePrices(`ok;1\n${line}`)).toThrow(
      "Line 2",
    );
  },
);
