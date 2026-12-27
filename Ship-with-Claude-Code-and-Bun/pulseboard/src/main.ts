import { createApp } from "./app";
import { openDatabase } from "./db/open";
import { createStore } from "./db/store";
import { createEngine } from "./monitor/engine";
import { createUrlGuard } from "./monitor/guard";
import {
  createNotifier,
  type Notify,
} from "./monitor/notify";
import { createProbe, type Probe } from "./monitor/probe";
import { createBoard } from "./page/board";

const env = (name: string) =>
  process.env[name]?.trim() || null;

const adminToken = env("ADMIN_TOKEN");
if (!adminToken || adminToken.length < 24) {
  console.error(
    "ADMIN_TOKEN needs at least 24 characters",
  );
  process.exit(1);
}
const webhook = env("WEBHOOK_URL");
const secret = env("WEBHOOK_SECRET");
if (webhook && !secret) {
  console.error("WEBHOOK_URL also needs WEBHOOK_SECRET");
  process.exit(1);
}

const db = openDatabase(
  env("DB_PATH") ?? "pulseboard.sqlite",
);
const store = createStore(db);
const board = createBoard(store);

const logOnly: Notify = async (alert) => {
  console.log(`${alert.type}: ${alert.monitor}`);
  return true;
};

// For development only: allows monitors on this computer
const guard =
  env("ALLOW_PRIVATE") === "yes"
    ? async () => {}
    : createUrlGuard();
const visit = createProbe();

/** The guard runs on every visit: a name can change */
const probe: Probe = async (url) => {
  try {
    await guard(url);
  } catch {
    const reason = "Address not allowed or unknown";
    return {
      ok: false,
      statusCode: null,
      latencyMs: 0,
      reason,
    };
  }
  return visit(url);
};

const engine = createEngine({
  store,
  probe,
  notify:
    webhook && secret
      ? createNotifier({ url: webhook, secret })
      : logOnly,
  onChange: board.refresh,
});

const app = createApp({
  store,
  board,
  adminToken,
  port: Number(env("PORT") ?? 3000),
  checkUrl: guard,
});

const timer = setInterval(engine.tick, 1000);
const MONTH = 30 * 24 * 60 * 60 * 1000;
const cleanup = Bun.cron("15 3 * * *", () => {
  store.deleteChecksBefore(Date.now() - MONTH);
});
console.log(`Pulseboard is listening on ${app.url}`);

async function shutdown() {
  clearInterval(timer);
  cleanup.stop();
  board.close();
  await engine.stop();
  await app.stop();
  db.close();
  process.exit(0);
}
process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
