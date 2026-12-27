import { Database } from "bun:sqlite";

const db = new Database(":memory:", { strict: true });

db.run(`
  CREATE TABLE tasks (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  ) STRICT
`);

const insert = db.query(
  "INSERT INTO tasks (title) VALUES ($title)",
);
const info = insert.run({ title: "Learn SQLite" });
insert.run({ title: "Create an index" });
console.log("last id:", info.lastInsertRowid);

const all = db.query("SELECT * FROM tasks").all();
console.log(all);

const byId = db.query(
  "SELECT title FROM tasks WHERE id = ?",
);
console.log(byId.get(2));
console.log(byId.get(99));
