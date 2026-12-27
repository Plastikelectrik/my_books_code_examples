import { Database } from "bun:sqlite";
import { rmSync } from "node:fs";

for (const suffix of ["", "-wal", "-shm"]) {
  rmSync(`speed.sqlite${suffix}`, { force: true });
}

using db = new Database("speed.sqlite", { strict: true });
db.run(
  "CREATE TABLE logs (id INTEGER PRIMARY KEY, text TEXT)",
);
const insert = db.query(
  "INSERT INTO logs (text) VALUES (?)",
);

function measure(work: () => void) {
  const start = performance.now();
  work();
  return performance.now() - start;
}

const separate = measure(() => {
  for (let i = 0; i < 500; i++) insert.run(`row ${i}`);
});
const together = measure(
  db.transaction(() => {
    for (let i = 0; i < 500; i++) insert.run(`row ${i}`);
  }),
);

console.log(
  "rows:",
  db.query("SELECT count(*) n FROM logs").get(),
);
console.log(
  "at least 5x faster:",
  separate / together > 5,
);
