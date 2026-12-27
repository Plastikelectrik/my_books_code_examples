import { openDatabase } from "./pulseboard/src/db/open";
import { createStore } from "./pulseboard/src/db/store";

const db = openDatabase(":memory:");
createStore(db).addMonitor({
  name: "A",
  url: "https://a.example/",
  intervalSec: 60,
});
const bytes = () =>
  db
    .query<{ n: number }, []>(
      `SELECT page_count * page_size AS n
       FROM pragma_page_count, pragma_page_size`,
    )
    .get()!.n;

const before = bytes();
db.run(`INSERT INTO checks (monitor_id, checked_at, ok,
    status_code, latency_ms)
  WITH RECURSIVE n(i) AS (
    SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 99999
  )
  SELECT 1, 1798761600000 + i * 60000, 1, 200, 120 FROM n`);
const each = (bytes() - before) / 100_000;

const checks = 20 * 60 * 24 * 30;
console.log("bytes for each check:", Math.round(each));
console.log(
  "checks in 30 days:",
  checks.toLocaleString("en"),
);
console.log(
  "megabytes:",
  Math.round((checks * each) / 1e6),
);
