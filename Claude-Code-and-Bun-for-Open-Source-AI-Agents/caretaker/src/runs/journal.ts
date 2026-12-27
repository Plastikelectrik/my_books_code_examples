import type { Database } from "bun:sqlite";
import { canonical } from "../agent/canonical";

/** The program no longer does the same as when it was saved */
export class Diverged extends Error {}

/** It is not known whether an action was completed */
export class Uncertain extends Error {}

export type Journal = ReturnType<typeof openJournal>;

export function openJournal(db: Database, run: string) {
  db.run(`CREATE TABLE IF NOT EXISTS steps (
    run TEXT NOT NULL,
    key TEXT NOT NULL,
    input TEXT NOT NULL,
    result TEXT,
    PRIMARY KEY (run, key)
  ) STRICT`);
  const find = db.query<
    { input: string; result: string | null },
    [string, string]
  >(`SELECT input, result FROM steps
     WHERE run = ? AND key = ?`);
  const begin = db.query(
    "INSERT INTO steps (run, key, input) VALUES (?, ?, ?)",
  );
  const finish = db.query(
    "UPDATE steps SET result = ? WHERE run = ? AND key = ?",
  );

  return {
    /**
     * Executes something once. The next times, it returns the
     * saved result. `again` says whether it can be repeated
     * when it was left halfway.
     */
    async step<T>(
      key: string,
      input: unknown,
      work: () => Promise<T>,
      again = true,
    ): Promise<T> {
      const print = new Bun.CryptoHasher("sha256")
        .update(canonical(input))
        .digest("hex");
      const saved = find.get(run, key);
      if (saved && saved.input !== print) {
        throw new Diverged(
          `${key} is not the same as before`,
        );
      }
      if (saved?.result)
        return JSON.parse(saved.result).value;
      if (saved && !again) {
        throw new Uncertain(
          `${key} began, and did not finish`,
        );
      }
      if (!saved) begin.run(run, key, print);
      const value = await work();
      finish.run(JSON.stringify({ value }), run, key);
      return value;
    },
  };
}
