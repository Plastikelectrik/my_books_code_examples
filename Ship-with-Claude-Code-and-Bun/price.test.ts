import { describe, expect, mock, test } from "bun:test";

function applyDiscount(cents: number, percent: number) {
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be from 0 to 100");
  }
  return Math.round(cents * (1 - percent / 100));
}

describe("applyDiscount", () => {
  test.each([
    [1000, 0, 1000],
    [1000, 100, 0],
    [999, 50, 500],
  ])("%d with %d%%", (cents, percent, expected) => {
    expect(applyDiscount(cents, percent)).toBe(expected);
  });

  test("refuses impossible discounts", () => {
    expect(() => applyDiscount(1000, 101)).toThrow(
      RangeError,
    );
  });
});

test("a mock remembers its calls", () => {
  const send = mock((to: string) => `sent to ${to}`);
  expect(send("ada")).toBe("sent to ada");
  expect(send.mock.calls).toEqual([["ada"]]);
});
