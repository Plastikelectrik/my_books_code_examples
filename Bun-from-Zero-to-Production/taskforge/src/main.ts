import { createApp } from "./server/app";
import { loadConfig } from "./server/config";
import { openDatabase } from "./server/db";

const config = loadConfig(process.env);
const db = openDatabase(config.databasePath);
const { server, auth } = createApp({ db, ...config });

const cleanup = Bun.cron("0 * * * *", () => {
  auth.deleteExpired();
});

console.log(`TaskForge is listening on ${server.url}`);

let closing = false;
async function shutdown() {
  if (closing) return;
  closing = true;
  // WebSockets never end on their own: close them after 5 s
  setTimeout(() => void server.stop(true), 5000).unref();
  cleanup.stop();
  await server.stop();
  db.close();
  process.exit(0);
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
