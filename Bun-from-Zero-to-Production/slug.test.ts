import { describe, expect, test } from "bun:test";
import { slugify } from "./slug";

describe("slugify", () => {
  test("joins the words with hyphens", () => {
    expect(slugify("Write the docs")).toBe(
      "write-the-docs",
    );
  });

  test("removes accents", () => {
    expect(slugify("Diseño Básico")).toBe(
      "diseno-basico",
    );
  });

  test("does not leave hyphens at the ends", () => {
    expect(slugify("  Hello, world!  ")).toBe(
      "hello-world",
    );
  });

  test("accepts text without any letters", () => {
    expect(slugify("???")).toBe("");
  });
});
