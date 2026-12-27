import { expect, test } from "bun:test";
import { report } from "./report";

const LOG = `GET / 200 12
GET /about 200 8
GET / 500 40
strange line
GET / 200 11
`;

test("counts visits and errors, most visited first", () => {
  expect(report(LOG)).toBe("/ 3 1\n/about 1 0");
});
test("an empty log gives an empty report", () => {
  expect(report("")).toBe("");
});
