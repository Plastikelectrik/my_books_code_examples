import { Database } from "bun:sqlite";
import v1 from "./sql/001_initial.sql" with { type: "text" };
import v2 from "./sql/002_add_paused.sql" with { type: "text" };

/** Add new files at the end. Never edit or reorder old ones */
const MIGRATIONS: { name: string; sql: string }[] = [
  { name: "001_initial", sql: v1 },
  { name: "002_add_paused", sql: v2 },
];

export function openDatabase(path: string): Database {
  const db = new Database(path, { strict: true });
  db.run("PRAGMA journal_mode = WAL");
  db.run("PRAGMA synchronous = NORMAL");
  db.run("PRAGMA busy_timeout = 5000");
  db.run("PRAGMA foreign_keys = ON");

  db.run(`CREATE TABLE IF NOT EXISTS applied_migrations (
    name TEXT PRIMARY KEY
  ) STRICT`);
  const isApplied = db.query(
    "SELECT 1 FROM applied_migrations WHERE name = ?",
  );
  const markApplied = db.query(
    "INSERT INTO applied_migrations VALUES (?)",
  );

  for (const { name, sql } of MIGRATIONS) {
    if (isApplied.get(name)) continue;
    db.transaction(() => {
      db.run(sql);
      markApplied.run(name);
    })();
  }
  return db;
}
