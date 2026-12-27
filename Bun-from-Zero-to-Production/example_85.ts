import { Database } from "bun:sqlite";

const db = new Database(":memory:", { strict: true });
db.run(`CREATE TABLE tasks (
  id INTEGER PRIMARY KEY, owner TEXT, title TEXT
) STRICT`);

const insert = db.query(
  "INSERT INTO tasks (owner, title) VALUES (?, ?)",
);
db.transaction(() => {
  for (let i = 0; i < 100_000; i++) {
    insert.run(`user${i % 1000}`, `Task ${i}`);
  }
})();

const query =
  "SELECT * FROM tasks WHERE owner = 'user42'";

function report(label: string) {
  const plan = db
    .query<{ detail: string }, []>(
      `EXPLAIN QUERY PLAN ${query}`,
    )
    .get()!;
  const statement = db.prepare(query);
  const start = performance.now();
  for (let i = 0; i < 20; i++) statement.all();
  const ms = performance.now() - start;
  console.log(`${label}: ${plan.detail}`);
  return ms;
}

const before = report("before");
db.run("CREATE INDEX tasks_by_owner ON tasks (owner)");
const after = report("after ");
console.log("at least 10x faster:", before / after > 10);
