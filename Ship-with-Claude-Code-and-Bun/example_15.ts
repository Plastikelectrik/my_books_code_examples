import { Database } from "bun:sqlite";

const db = new Database(":memory:", { strict: true });
db.run(`CREATE TABLE visits (
  page TEXT NOT NULL,
  ms INTEGER NOT NULL
) STRICT`);

const add = db.query(
  "INSERT INTO visits VALUES ($page, $ms)",
);
add.run({ page: "/", ms: 12 });
add.run({ page: "/", ms: 18 });
add.run({
  page: "/about'; DROP TABLE visits; --",
  ms: 9,
});

const summary = db.query<
  { page: string; average: number },
  []
>(
  `SELECT page, avg(ms) AS average
   FROM visits GROUP BY page ORDER BY average DESC`,
);
console.log(summary.all());
