import type { Database } from "bun:sqlite";

export type State =
  "waiting" | "approved" | "refused" | "used";

export interface Proposal {
  id: string;
  kind: string;
  /** What the person reads */
  summary: string;
  /** What will be executed, as JSON */
  payload: string;
  state: State;
  by: string | null;
  at: number;
}

export function openGate(
  db: Database,
  options: { now?: () => number; hours?: number } = {},
) {
  const { now = Date.now, hours = 24 } = options;
  db.run(`CREATE TABLE IF NOT EXISTS proposals (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    summary TEXT NOT NULL,
    payload TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'waiting',
    by TEXT,
    at INTEGER NOT NULL
  ) STRICT`);
  const find = db.query<Proposal, [string]>(
    "SELECT * FROM proposals WHERE id = ?",
  );
  /** Moves from one state to another, if it was in the first */
  const move = (
    id: string,
    from: State,
    to: State,
    by?: string,
  ) =>
    db
      .query(
        `UPDATE proposals
         SET state = ?, by = COALESCE(?, by), at = ?
         WHERE id = ? AND state = ?`,
      )
      .run(to, by ?? null, now(), id, from).changes === 1;

  return {
    /** The same content always has the same id */
    propose(
      kind: string,
      summary: string,
      payload: unknown,
    ): Proposal {
      const text = JSON.stringify(payload);
      const id = new Bun.CryptoHasher("sha256")
        .update(`${kind}\n${text}`)
        .digest("hex")
        .slice(0, 12);
      db.query(
        `INSERT INTO proposals (id, kind, summary, payload, at)
         VALUES (?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING`,
      ).run(id, kind, summary, text, now());
      return find.get(id)!;
    },

    approve: (id: string, by: string) =>
      move(id, "waiting", "approved", by),
    refuse: (id: string, by: string) =>
      move(id, "waiting", "refused", by),

    waiting: () =>
      db
        .query<Proposal, []>(
          "SELECT * FROM proposals WHERE state = 'waiting'",
        )
        .all(),

    /**
     * Just before acting. It works once: the approval is spent,
     * even if the action fails afterwards.
     */
    spend(id: string): unknown {
      const proposal = find.get(id);
      if (!proposal)
        throw new Error(`There is no proposal ${id}`);
      if (now() - proposal.at > hours * 3_600_000) {
        throw new Error(
          `${id}: the approval has expired`,
        );
      }
      if (!move(id, "approved", "used")) {
        throw new Error(
          `${id} is ${proposal.state}, not approved`,
        );
      }
      return JSON.parse(proposal.payload);
    },
  };
}
export type Gate = ReturnType<typeof openGate>;
