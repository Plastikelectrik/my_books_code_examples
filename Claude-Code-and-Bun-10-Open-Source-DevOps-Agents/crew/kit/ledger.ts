import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import type { Ask, Engine } from "./engine";
import type { Shape } from "./shape";

export function openDatabase(path: string): Database {
  if (path !== ":memory:") {
    mkdirSync(dirname(path), { recursive: true });
  }
  const db = new Database(path, { strict: true });
  db.run("PRAGMA journal_mode = WAL");
  db.run("PRAGMA busy_timeout = 5000");
  return db;
}

export interface Total {
  agent: string;
  runs: number;
  failed: number;
  usd: number;
}

export function openLedger(db: Database, now = Date.now) {
  db.run(`CREATE TABLE IF NOT EXISTS runs (
    id INTEGER PRIMARY KEY,
    agent TEXT NOT NULL,
    engine TEXT NOT NULL,
    at INTEGER NOT NULL,
    ms INTEGER NOT NULL,
    usd REAL NOT NULL,
    error TEXT
  ) STRICT`);
  const save = db.query(
    `INSERT INTO runs (agent, engine, at, ms, usd, error)
     VALUES (?, ?, ?, ?, ?, ?)`,
  );
  const since = db.query<{ usd: number }, [number]>(
    `SELECT COALESCE(SUM(usd), 0) AS usd
     FROM runs WHERE at >= ?`,
  );

  return {
    spentSince: (time: number) => since.get(time)!.usd,

    totals: () =>
      db
        .query<Total, []>(
          `SELECT agent, COUNT(*) AS runs,
             COUNT(error) AS failed,
             ROUND(SUM(usd), 4) AS usd
           FROM runs GROUP BY agent ORDER BY usd DESC`,
        )
        .all(),

    /** The same engine, with somebody taking notes */
    watch(
      engine: Engine,
      agent: string,
      dailyUsd = 5,
    ): Engine {
      return {
        name: engine.name,
        async ask<const S extends Shape>(job: Ask<S>) {
          const day = 24 * 3_600_000;
          const spent = since.get(now() - day)!.usd;
          if (spent >= dailyUsd) {
            throw new Error(
              `The limit of $${dailyUsd} a day is spent`,
            );
          }
          const started = now();
          const note = (
            usd: number,
            error: string | null,
          ) =>
            save.run(
              agent,
              engine.name,
              started,
              now() - started,
              usd,
              error,
            );
          try {
            const reply = await engine.ask(job);
            note(reply.usd, null);
            return reply;
          } catch (error) {
            note(0, String((error as Error).message));
            throw error;
          }
        },
      };
    },
  };
}
