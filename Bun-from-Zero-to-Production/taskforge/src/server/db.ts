import { Database } from "bun:sqlite";

const MIGRATIONS = [
  `CREATE TABLE users (
     id INTEGER PRIMARY KEY,
     email TEXT NOT NULL UNIQUE,
     password TEXT NOT NULL
   ) STRICT;

   CREATE TABLE sessions (
     token_hash TEXT PRIMARY KEY,
     user_id INTEGER NOT NULL
       REFERENCES users(id) ON DELETE CASCADE,
     expires_at INTEGER NOT NULL
   ) STRICT;

   CREATE TABLE projects (
     id INTEGER PRIMARY KEY,
     name TEXT NOT NULL
   ) STRICT;

   CREATE TABLE members (
     project_id INTEGER NOT NULL
       REFERENCES projects(id) ON DELETE CASCADE,
     user_id INTEGER NOT NULL
       REFERENCES users(id) ON DELETE CASCADE,
     PRIMARY KEY (project_id, user_id)
   ) STRICT, WITHOUT ROWID;

   CREATE INDEX members_by_user ON members (user_id);

   CREATE TABLE tasks (
     id INTEGER PRIMARY KEY,
     project_id INTEGER NOT NULL
       REFERENCES projects(id) ON DELETE CASCADE,
     title TEXT NOT NULL,
     done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1))
   ) STRICT;

   CREATE INDEX tasks_by_project ON tasks (project_id);`,
];

export function openDatabase(path: string): Database {
  const db = new Database(path, { strict: true });
  db.run("PRAGMA journal_mode = WAL");
  db.run("PRAGMA synchronous = NORMAL");
  db.run("PRAGMA foreign_keys = ON");
  db.run("PRAGMA busy_timeout = 5000");

  const { user_version } = db
    .query<{ user_version: number }, []>(
      "PRAGMA user_version",
    )
    .get()!;
  for (let v = user_version; v < MIGRATIONS.length; v++) {
    db.transaction(() => {
      db.run(MIGRATIONS[v]!);
      db.run(`PRAGMA user_version = ${v + 1}`);
    })();
  }
  return db;
}
