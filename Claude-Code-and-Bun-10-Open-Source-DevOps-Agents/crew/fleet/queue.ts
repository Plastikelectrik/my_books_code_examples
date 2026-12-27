import type { Database } from "bun:sqlite";
import type { Wanted } from "./table";

export type JobState =
  "waiting" | "running" | "done" | "failed";
export interface Job {
  id: number;
  agent: string;
  key: string;
  command: string;
  state: JobState;
  at: number;
  result: string | null;
}

export function openQueue(
  db: Database,
  limits: { atOnce: number; perHour: number },
  now = Date.now,
) {
  db.run(`CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY,
    agent TEXT NOT NULL,
    key TEXT NOT NULL,
    command TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'waiting',
    at INTEGER NOT NULL,
    started INTEGER,
    result TEXT
  ) STRICT`);
  // Whoever was running when the machine stopped, runs again
  db.run(
    "UPDATE jobs SET state = 'waiting' WHERE state = 'running'",
  );
  const number = (sql: string, ...values: number[]) =>
    db.query<{ n: number }, number[]>(sql).get(...values)!
      .n;

  return {
    /** Says whether it was accepted, and if not, why */
    add({
      agent,
      key,
      command,
      rest,
    }: Wanted): string | null {
      const same = db
        .query<{ state: JobState; at: number }, [string]>(
          `SELECT state, at FROM jobs
           WHERE key = ? ORDER BY id DESC`,
        )
        .get(key);
      if (same?.state === "waiting")
        return "it is already waiting";
      if (same && now() - same.at < rest)
        return "it was done recently";
      db.query(
        `INSERT INTO jobs (agent, key, command, at)
         VALUES (?, ?, ?, ?)`,
      ).run(agent, key, JSON.stringify(command), now());
      return null;
    },

    /** The next one, if the limits allow it */
    take(): Job | null {
      const running = number(
        `SELECT COUNT(*) AS n FROM jobs
         WHERE state = 'running'`,
      );
      const hour = number(
        "SELECT COUNT(*) AS n FROM jobs WHERE started > ?",
        now() - 3_600_000,
      );
      if (
        running >= limits.atOnce ||
        hour >= limits.perHour
      ) {
        return null;
      }
      return db
        .query<Job, [number]>(
          `UPDATE jobs SET state = 'running', started = ?
           WHERE id = (SELECT id FROM jobs
                       WHERE state = 'waiting'
                       ORDER BY id LIMIT 1)
           RETURNING *`,
        )
        .get(now());
    },

    finish(
      id: number,
      state: "done" | "failed",
      result: string,
    ) {
      db.query(
        "UPDATE jobs SET state = ?, result = ? WHERE id = ?",
      ).run(state, result, id);
    },

    last: (n = 30) =>
      db
        .query<Job, [number]>(
          "SELECT * FROM jobs ORDER BY id DESC LIMIT ?",
        )
        .all(n),
  };
}
export type Queue = ReturnType<typeof openQueue>;
