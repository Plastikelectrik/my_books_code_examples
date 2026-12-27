import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { createApp } from "../src/app";
import { openDatabase } from "../src/db/open";
import { createStore, type Store } from "../src/db/store";
import { createEngine } from "../src/monitor/engine";
import type { Monitor } from "../src/types";

const DOWN = {
  ok: false,
  statusCode: 503,
  latencyMs: 1,
  reason: "HTTP 503",
};
let store: Store;
let shop: Monitor;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  store = createStore(openDatabase(":memory:"));
  shop = store.addMonitor({
    name: "Shop",
    url: "https://shop.example/",
    intervalSec: 60,
  })!;
  app = createApp({ store, adminToken: "t", port: 0 });
});
afterEach(() => app.stop(true));

const patch = (id: number, body: unknown, token = "t") =>
  fetch(new URL(`/api/monitors/${id}`, app.url), {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });

test("a paused monitor is not visited", async () => {
  expect((await patch(1, { paused: true })).status).toBe(
    200,
  );
  expect(store.due(Date.now())).toEqual([]);
  expect(store.statuses(0)[0]!.status).toBe("paused");

  await patch(1, { paused: false });
  expect(store.due(Date.now())).toHaveLength(1);
});

test("pausing closes the incident in silence", async () => {
  store.startIncident(shop.id, 1000, "HTTP 503");
  store.setPaused(shop.id, true, 5000);
  expect(store.openIncident(shop.id)).toBeNull();
  expect(store.recentIncidents(1)[0]!.endedAt).toBe(5000);
});

test("a visit in progress does not count", async () => {
  store.recordCheck(shop, 1, DOWN); // one more would open it
  const alerts: unknown[] = [];
  const engine = createEngine({
    store,
    now: () => 100_000,
    probe: async () => {
      store.setPaused(shop.id, true, 100_000);
      return DOWN;
    },
    notify: async (alert) => alerts.push(alert) > 0,
  });
  engine.tick();
  await engine.idle();
  expect(alerts).toEqual([]);
  expect(store.openIncident(shop.id)).toBeNull();
});

test("refuses what it should", async () => {
  expect(
    (await patch(1, { paused: true }, "x")).status,
  ).toBe(401);
  expect((await patch(1, { paused: "yes" })).status).toBe(
    422,
  );
  expect((await patch(1, null)).status).toBe(422);
  expect((await patch(99, { paused: true })).status).toBe(
    404,
  );
});
