import { beforeEach, expect, test } from "bun:test";
import { openDatabase } from "../src/db/open";
import { createStore, type Store } from "../src/db/store";
import { createEngine } from "../src/monitor/engine";
import type { Alert } from "../src/monitor/notify";
import type { CheckResult } from "../src/types";

const result = (ok: boolean): CheckResult => ({
  ok,
  statusCode: ok ? 200 : 503,
  latencyMs: 10,
  reason: ok ? null : "HTTP 503",
});

let store: Store;
let alerts: Alert[];
let clock: number;

beforeEach(() => {
  store = createStore(openDatabase(":memory:"));
  alerts = [];
  clock = 1_000_000;
});

function add(name: string) {
  const url = `https://${name}.example/`;
  return store.addMonitor({
    name,
    url,
    intervalSec: 60,
  })!;
}

function engineWith(
  probe: (url: string) => Promise<CheckResult>,
) {
  return createEngine({
    store,
    probe,
    now: () => clock,
    notify: async (alert) => {
      alerts.push(alert);
      return true;
    },
  });
}

test("one outage sends two alerts", async () => {
  add("shop");
  const story = [
    true,
    false,
    true,
    false,
    false,
    false,
    true,
  ];
  const engine = engineWith(async () =>
    result(story.shift()!),
  );

  while (story.length > 0) {
    engine.tick();
    await engine.idle();
    clock += 60_000;
  }

  expect(alerts.map((alert) => alert.type)).toEqual([
    "incident.opened",
    "incident.closed",
  ]);
  expect(alerts[1]).toMatchObject({
    monitor: "shop",
    reason: "HTTP 503",
    startedAt: 1_000_000 + 4 * 60_000,
    endedAt: 1_000_000 + 6 * 60_000,
  });
});

test("visits at most five sites at a time", async () => {
  for (let i = 0; i < 12; i++) add(`site${i}`);
  let active = 0;
  let highest = 0;
  let visits = 0;
  const engine = engineWith(async () => {
    highest = Math.max(highest, ++active);
    visits++;
    await Bun.sleep(1);
    active--;
    return result(true);
  });
  engine.tick();
  engine.tick(); // must not repeat the ones in progress
  await engine.idle();
  expect({ highest, visits }).toEqual({
    highest: 5,
    visits: 12,
  });
});

test("a monitor deleted during its visit", async () => {
  const shop = add("shop");
  const engine = engineWith(async () => {
    store.deleteMonitor(shop.id);
    return result(false);
  });
  engine.tick();
  await engine.idle();
  expect(store.recentOutcomes(shop.id, 5)).toEqual([]);
  expect(alerts).toEqual([]);
});
