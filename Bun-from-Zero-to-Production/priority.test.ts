import { expect, test } from "bun:test";

function parsePriority(text: string) {
  const value = text.trim().toLowerCase();
  if (["1", "high", "urgent"].includes(value))
    return "high";
  if (["3", "low"].includes(value)) return "low";
  if (["", "2", "normal"].includes(value))
    return "normal";
  throw new Error(`Unknown priority: ${text}`);
}

test.each([
  ["high", "high"],
  [" URGENT ", "high"],
  ["3", "low"],
  ["", "normal"],
])("%j is %s", (input, expected) => {
  expect(parsePriority(input)).toBe(expected);
});

test("rejects unknown values", () => {
  expect(() => parsePriority("asap")).toThrow("asap");
});
