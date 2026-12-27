import { expect, test } from "bun:test";

test("objects are compared by content", () => {
  const task = { id: 1, tags: ["home"] };
  expect(task).toEqual({ id: 1, tags: ["home"] });
  expect(task).toMatchObject({ id: 1 });
});

test("decimal numbers need tolerance", () => {
  expect(0.1 + 0.2).not.toBe(0.3);
  expect(0.1 + 0.2).toBeCloseTo(0.3);
});

test("a function that must fail", () => {
  expect(() => JSON.parse("{")).toThrow(SyntaxError);
});

test("a promise that must fail", async () => {
  const load = async () => {
    throw new Error("Network down");
  };
  await expect(load()).rejects.toThrow("Network down");
});
