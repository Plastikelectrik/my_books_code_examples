import type { Database } from "bun:sqlite";

/** The same failure gives the same text, on any day */
export function fingerprint(clues: string[]): string {
  const stable = clues
    .join("\n")
    .split("\n")
    .filter((line) =>
      /error|fail|cannot|refused/i.test(line),
    )
    .map((line) =>
      line
        .replace(/\b[0-9a-f]{7,}\b/gi, "#")
        .replace(/(\/[\w.@-]+)+/g, "/…")
        .replace(/\d+(\.\d+)*/g, "#")
        .trim(),
    );
  return new Bun.CryptoHasher("sha256")
    .update([...new Set(stable)].slice(0, 10).join("\n"))
    .digest("hex")
    .slice(0, 16);
}

export interface Known {
  report: string;
  times: number;
}

export function openMemory(db: Database, now = Date.now) {
  db.run(`CREATE TABLE IF NOT EXISTS failures (
    print TEXT PRIMARY KEY,
    report TEXT NOT NULL,
    times INTEGER NOT NULL DEFAULT 1,
    last INTEGER NOT NULL
  ) STRICT`);
  return {
    /** Counts one more, if it is known and recent */
    recall(print: string, days = 30): Known | null {
      return db
        .query<Known, [number, string, number]>(
          `UPDATE failures SET times = times + 1, last = ?
           WHERE print = ? AND last > ?
           RETURNING report, times`,
        )
        .get(now(), print, now() - days * 86_400_000);
    },
    save(print: string, report: string): void {
      db.query(
        `INSERT INTO failures (print, report, last)
         VALUES (?, ?, ?)
         ON CONFLICT (print) DO UPDATE
         SET report = excluded.report, last = excluded.last,
             times = times + 1`,
      ).run(print, report, now());
    },
  };
}
export type Memory = ReturnType<typeof openMemory>;
