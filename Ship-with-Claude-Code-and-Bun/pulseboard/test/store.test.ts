import { beforeEach, expect, test } from "bun:test";
import { openDatabase } from "../src/db/open";
import { createStore, type Store } from "../src/db/store";
import type { CheckResult, Monitor } from "../src/types";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2027, 0, 15, 12);

const good: CheckResult = {
  ok: true,
  statusCode: 200,
  latencyMs: 80,
  reason: null,
};
const bad: CheckResult = {
  ok: false,
  statusCode: 503,
  latencyMs: 40,
  reason: "HTTP 503",
};

let store: Store;
let shop: Monitor;

beforeEach(() => {
  store = createStore(openDatabase(":memory:"));
  shop = store.addMonitor({
    name: "Shop",
    url: "https://shop.example",
    intervalSec: 60,
  })!;
});

test("a repeated URL is rejected", () => {
  const { name, url, intervalSec } = shop;
  expect(
    store.addMonitor({ name, url, intervalSec }),
  ).toBeNull();
  expect(store.countMonitors()).toBe(1);
});

test("a check schedules the next one", () => {
  expect(store.due(NOW)).toEqual([shop]);
  store.recordCheck(shop, NOW, good);
  expect(store.due(NOW + 59_999)).toEqual([]);
  expect(store.due(NOW + 60_000)).toEqual([shop]);
});

test("a new monitor has no uptime", () => {
  expect(store.statuses(NOW - DAY)).toEqual([
    {
      id: 1,
      name: "Shop",
      status: "unknown",
      uptime: null,
    },
  ]);
});

test("uptime counts only the last 24 hours", () => {
  store.recordCheck(shop, NOW - DAY - 1, bad); // too old
  store.recordCheck(shop, NOW - DAY, bad); // exactly inside
  store.recordCheck(shop, NOW - 2, good);
  store.recordCheck(shop, NOW - 1, good);
  store.recordCheck(shop, NOW, good);
  expect(store.statuses(NOW - DAY)[0]).toMatchObject({
    status: "up",
    uptime: 0.75,
  });
});

test("a failed check alone does not mean down", () => {
  const status = () =>
    store.statuses(NOW - DAY)[0]!.status;
  store.recordCheck(shop, NOW, bad);
  expect(status()).toBe("unknown"); // nothing good yet
  store.recordCheck(shop, NOW + 1, good);
  store.recordCheck(shop, NOW + 2, bad);
  expect(status()).toBe("up");
  store.startIncident(shop.id, NOW, "HTTP 503");
  expect(store.statuses(NOW - DAY)[0]!.status).toBe(
    "down",
  );
});

test("only one incident can be open", () => {
  store.startIncident(shop.id, NOW, "first");
  expect(() =>
    store.startIncident(shop.id, NOW, "second"),
  ).toThrow("UNIQUE");
});

test("deleting a monitor deletes its history", () => {
  store.recordCheck(shop, NOW, bad);
  store.startIncident(shop.id, NOW, "HTTP 503");
  expect(store.deleteMonitor(shop.id)).toBe(true);
  expect(store.recentIncidents(10)).toEqual([]);
  expect(store.recentOutcomes(shop.id, 10)).toEqual([]);
  expect(store.deleteMonitor(shop.id)).toBe(false);
  expect(store.recordCheck(shop, NOW, good)).toBe(false);
});

test("the interval is limited by the database", () => {
  expect(() =>
    store.addMonitor({
      name: "x",
      url: "y",
      intervalSec: 5,
    }),
  ).toThrow("CHECK");
});
