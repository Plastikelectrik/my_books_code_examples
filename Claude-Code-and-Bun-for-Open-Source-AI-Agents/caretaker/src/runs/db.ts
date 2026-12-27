import { Database } from "bun:sqlite";

export function openDatabase(path: string): Database {
  const db = new Database(path, { strict: true });
  // Readers and a writer at the same time
  db.run("PRAGMA journal_mode = WAL");
  // If another process is writing, wait up to 5 seconds
  db.run("PRAGMA busy_timeout = 5000");
  db.run("PRAGMA foreign_keys = ON");
  return db;
}

/** Everything or nothing. Takes the turn to write at once */
export function transaction<T>(
  db: Database,
  work: () => T,
): T {
  return db.transaction(work).immediate();
}
