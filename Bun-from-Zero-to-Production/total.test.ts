import { expect, test } from "bun:test";

test("adds up the order", () => {
  const order = { items: 3, total: 30, currency: "EUR" };
  expect(order).toEqual({
    items: 3,
    total: 35,
    currency: "EUR",
  });
});
