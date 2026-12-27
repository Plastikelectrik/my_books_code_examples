import { expect, test } from "bun:test";
import { validateMonitor } from "../src/validate";

const shop = {
  name: "Shop",
  url: "https://shop.example",
  intervalSec: 60,
};
const check = (change: object) =>
  validateMonitor({ ...shop, ...change });

test.each([
  { intervalSec: 30 },
  { intervalSec: 3600 },
  { name: "x".repeat(80) },
  { name: "x" },
])("accepts the exact limit %#", (change) => {
  expect(check(change)).toMatchObject({ ok: true });
});

test.each([
  { intervalSec: 29 },
  { intervalSec: 3601 },
  { intervalSec: 60.5 },
  { intervalSec: "60" },
  { name: "x".repeat(81) },
  { name: "" },
  { name: 7 },
  { url: 7 },
  { url: "shop" },
  { url: "ftp://shop.example" },
  { url: "https://user@shop.example" },
  { url: "https://:secret@shop.example" },
])("refuses %p", (change) => {
  expect(check(change)).toMatchObject({ ok: false });
});

test.each([null, 7, "text", undefined])(
  "refuses %p",
  (body) => {
    expect(validateMonitor(body)).toMatchObject({
      ok: false,
    });
  },
);
