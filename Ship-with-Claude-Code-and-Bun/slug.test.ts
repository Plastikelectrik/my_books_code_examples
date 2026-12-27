import { expect, test } from "bun:test";
import { slugify } from "./slug";

test.each([
  ["Hello, World!", "hello-world"],
  ["  Crème brûlée  ", "creme-brulee"],
  ["C++ & Rust", "c-rust"],
  ["---", ""],
])("%p", (title, expected) => {
  expect(slugify(title)).toBe(expected);
});
