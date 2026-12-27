import { expect, test } from "bun:test";
import { decide } from "../src/monitor/decide";

const OK = true;
const NO = false;

test.each([
  // case, outcomes (newest first), is it open?, expected
  ["no data", [], false, "wait"],
  ["healthy", [OK, OK], false, "wait"],
  ["first check fails", [NO], false, "wait"],
  ["one failure", [NO, OK, OK], false, "wait"],
  ["two failures", [NO, NO, OK], false, "open"],
  ["interrupted", [NO, OK, NO], false, "wait"],
  ["still down", [NO, NO, NO], true, "wait"],
  ["recovered", [OK, NO, NO], true, "close"],
  ["already closed", [OK, NO, NO], false, "wait"],
] as const)("%s", (_name, outcomes, isOpen, expected) => {
  expect(decide([...outcomes], isOpen)).toBe(expected);
});
