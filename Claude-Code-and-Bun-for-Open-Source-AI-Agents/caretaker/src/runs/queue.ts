import type { Database } from "bun:sqlite";

export type JobState =
  | "ready" // it can be taken
  | "running" // somebody has it, until its lease expires
  | "waiting" // for a person
  | "done"
  | "failed";

export interface Job {
  id: number;
  kind: string;
  payload: string;
  state: JobState;
  attempts: number;
  error: string | null;
}

export type Queue = ReturnType<typeof openQueue>;

const FIELDS =
  "id, kind, payload, state, attempts, error";

export function openQueue(
  db: Database,
  options: { now?: () => number; leaseMs?: number } = {},
) {
  const { now = Date.now, leaseMs = 60_000 } = options;
  db.run(`CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY,
    kind TEXT NOT NULL,
    -- The same event may arrive twice
    unique_key TEXT NOT NULL UNIQUE,
    payload TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'ready',
    attempts INTEGER NOT NULL DEFAULT 0,
    ready_at INTEGER NOT NULL,
    lease TEXT,
    lease_until INTEGER,
    error TEXT
  ) STRICT`);
  db.run(`CREATE INDEX IF NOT EXISTS jobs_next
    ON jobs (state, ready_at)`);

  /** Changes a job only if we still have it */
  const release = (
    id: number,
    lease: string,
    state: JobState,
    more: { readyAt?: number; error?: string } = {},
  ): boolean =>
    db
      .query(
        `UPDATE jobs SET state = ?, ready_at = ?, error = ?,
           lease = NULL, lease_until = NULL
         WHERE id = ? AND lease = ?`,
      )
      .run(
        state,
        more.readyAt ?? now(),
        more.error ?? null,
        id,
        lease,
      ).changes === 1;

  return {
    /** Returns false if that work was already there */
    add(
      kind: string,
      key: string,
      payload: unknown,
    ): boolean {
      return (
        db
          .query(
            `INSERT INTO jobs
               (kind, unique_key, payload, ready_at)
             VALUES (?, ?, ?, ?)
             ON CONFLICT (unique_key) DO NOTHING`,
          )
          .run(kind, key, JSON.stringify(payload), now())
          .changes === 1
      );
    },

    /** Takes the next one, in a single instruction */
    claim(): { job: Job; lease: string } | null {
      const lease = crypto.randomUUID();
      const job = db
        .query<Job, (string | number)[]>(
          `UPDATE jobs SET state = 'running', lease = ?,
             lease_until = ?, attempts = attempts + 1
           WHERE id = (
             SELECT id FROM jobs
             WHERE (state = 'ready' AND ready_at <= ?)
                OR (state = 'running' AND lease_until < ?)
             ORDER BY ready_at, id LIMIT 1)
           RETURNING ${FIELDS}`,
        )
        .get(lease, now() + leaseMs, now(), now());
      return job && { job, lease };
    },

    /** "I am still here". False: somebody else has it now */
    renew(id: number, lease: string): boolean {
      return (
        db
          .query(
            `UPDATE jobs SET lease_until = ?
             WHERE id = ? AND lease = ?`,
          )
          .run(now() + leaseMs, id, lease).changes === 1
      );
    },

    done: (id: number, lease: string) =>
      release(id, lease, "done"),
    wait: (id: number, lease: string) =>
      release(id, lease, "waiting"),
    fail: (id: number, lease: string, error: string) =>
      release(id, lease, "failed", { error }),
    retry: (
      id: number,
      lease: string,
      delayMs: number,
      error: string,
    ) =>
      release(id, lease, "ready", {
        readyAt: now() + delayMs,
        error,
      }),

    /** A person has answered: it can continue */
    wake(id: number): boolean {
      return (
        db
          .query(
            `UPDATE jobs SET state = 'ready', ready_at = ?,
               attempts = 0
             WHERE id = ? AND state = 'waiting'`,
          )
          .run(now(), id).changes === 1
      );
    },

    /** How many there are in each state */
    count(): Partial<Record<JobState, number>> {
      const rows = db
        .query<{ state: JobState; n: number }, []>(
          `SELECT state, COUNT(*) AS n
           FROM jobs GROUP BY state`,
        )
        .all();
      return Object.fromEntries(
        rows.map((r) => [r.state, r.n]),
      );
    },

    list(): Job[] {
      return db
        .query<Job, []>(
          `SELECT ${FIELDS} FROM jobs ORDER BY id`,
        )
        .all();
    },
  };
}
