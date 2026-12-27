import type { Database } from "bun:sqlite";
import { canonical } from "../agent/canonical";
import type { ToolUseBlock } from "../model/types";

export type ApprovalState =
  "pending" | "approved" | "rejected";

export interface Approval {
  id: number;
  run: string;
  callId: string;
  tool: string;
  /** The exact parameters, as JSON */
  input: string;
  reason: string;
  state: ApprovalState;
  /** Who decided, and what they said */
  decidedBy: string | null;
  note: string | null;
}

export type Approvals = ReturnType<
  typeof createApprovals
>;

const fingerprint = (call: ToolUseBlock) =>
  new Bun.CryptoHasher("sha256")
    .update(`${call.name}\n${canonical(call.input)}`)
    .digest("hex");

const FIELDS = `id, run, call_id AS callId, tool, input,
  reason, state, decided_by AS decidedBy, note`;

export function createApprovals(db: Database) {
  db.run(`CREATE TABLE IF NOT EXISTS approvals (
    id INTEGER PRIMARY KEY,
    run TEXT NOT NULL,
    call_id TEXT NOT NULL,
    tool TEXT NOT NULL,
    input TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    reason TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'pending'
      CHECK (state IN ('pending', 'approved', 'rejected')),
    decided_by TEXT,
    note TEXT,
    UNIQUE (run, call_id)
  ) STRICT`);

  return {
    /** The approval of this call. It is created if needed */
    request(
      run: string,
      call: ToolUseBlock,
      reason: string,
    ): Approval {
      const print = fingerprint(call);
      db.query(
        `INSERT INTO approvals
           (run, call_id, tool, input, fingerprint, reason)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT (run, call_id) DO NOTHING`,
      ).run(
        run,
        call.id,
        call.name,
        JSON.stringify(call.input),
        print,
        reason,
      );
      const row = db
        .query<
          Approval & { fingerprint: string },
          string[]
        >(
          `SELECT ${FIELDS}, fingerprint FROM approvals
           WHERE run = ? AND call_id = ?`,
        )
        .get(run, call.id)!;
      if (row.fingerprint !== print) {
        throw new Error(
          "The call changed after it was approved",
        );
      }
      return row;
    },

    /** Returns false if somebody had already decided */
    decide(
      id: number,
      state: "approved" | "rejected",
      by: string,
      note: string | null = null,
    ): boolean {
      const { changes } = db
        .query(
          `UPDATE approvals
           SET state = ?, decided_by = ?, note = ?
           WHERE id = ? AND state = 'pending'`,
        )
        .run(state, by, note, id);
      return changes === 1;
    },

    pending(): Approval[] {
      return db
        .query<Approval, []>(
          `SELECT ${FIELDS} FROM approvals
           WHERE state = 'pending' ORDER BY id`,
        )
        .all();
    },
  };
}
