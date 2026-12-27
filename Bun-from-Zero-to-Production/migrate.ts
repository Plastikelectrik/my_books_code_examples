import type { Database } from "bun:sqlite";

const migrations: string[] = [
  `CREATE TABLE projects (
     id INTEGER PRIMARY KEY,
     name TEXT NOT NULL UNIQUE
   ) STRICT;
   CREATE TABLE tasks (
     id INTEGER PRIMARY KEY,
     project_id INTEGER NOT NULL
       REFERENCES projects(id) ON DELETE CASCADE,
     title TEXT NOT NULL,
     done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1)),
     created_at TEXT NOT NULL DEFAULT (datetime('now'))
   ) STRICT;`,
  `ALTER TABLE tasks
     ADD COLUMN priority TEXT NOT NULL DEFAULT 'normal';`,
  `CREATE INDEX tasks_by_project ON tasks (project_id, done);`,
];

export function migrate(db: Database): number {
  const row = db
    .query<{ user_version: number }, []>(
      "PRAGMA user_version",
    )
    .get()!;

  for (
    let v = row.user_version;
    v < migrations.length;
    v++
  ) {
    db.transaction(() => {
      db.run(migrations[v]!);
      db.run(`PRAGMA user_version = ${v + 1}`);
    })();
  }
  return migrations.length - row.user_version;
}
