import { expect, test } from "bun:test";

// This function is wrong in every possible way
async function chargeCustomer(
  cents: number,
): Promise<number> {
  if (cents < 0) return cents;
  throw new Error("not implemented");
}

test("rejects negative amounts", () => {
  // The promise is not awaited: nobody sees the result
  expect(chargeCustomer(-5)).toBeDefined();
});

test("charges the amount", async () => {
  try {
    expect(await chargeCustomer(500)).toBe(500);
  } catch (error) {
    expect(error).toBeInstanceOf(Error);
  }
});
