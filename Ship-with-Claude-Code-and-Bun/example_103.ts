import { openDatabase } from "./pulseboard/src/db/open";
import { createStore } from "./pulseboard/src/db/store";

function measure(prepare = "") {
  const db = openDatabase(":memory:");
  if (prepare) db.run(prepare);
  const store = createStore(db);
  for (let i = 0; i < 50; i++) {
    const url = `https://site${i}.example/`;
    store.addMonitor({
      name: `${i}`,
      url,
      intervalSec: 60,
    });
  }
  db.run(`INSERT INTO checks (monitor_id, checked_at, ok,
      latency_ms)
    WITH RECURSIVE n(i) AS (
      SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 299999
    )
    SELECT 1 + i % 50, i * 1000, i % 97 > 0, 20 FROM n`);

  const plan = db
    .query<{ detail: string }, []>(
      `EXPLAIN QUERY PLAN SELECT ok FROM checks
       WHERE monitor_id = 7 ORDER BY checked_at DESC LIMIT 2`,
    )
    .all();
  for (const { detail } of plan) {
    console.log("  ", detail.split(" (")[0]);
  }
  const start = performance.now();
  for (let i = 0; i < 20; i++) store.recentOutcomes(7, 2);
  return (performance.now() - start) / 20;
}

console.log("with the index:");
const withIndex = measure();
console.log("without it:");
const without = measure("DROP INDEX checks_by_monitor");
console.log(
  "at least 50 times slower:",
  without / withIndex > 50,
);
