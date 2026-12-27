import type { Database } from "bun:sqlite";
import type {
  CheckResult,
  Incident,
  Monitor,
  MonitorStatus,
} from "../types";

export type NewMonitor = Omit<Monitor, "id">;
export type Store = ReturnType<typeof createStore>;

const MONITOR = `id, name, url, interval_sec AS intervalSec`;
const INCIDENT = `id, monitor_id AS monitorId,
  started_at AS startedAt, ended_at AS endedAt, reason`;

export function createStore(db: Database) {
  return {
    /** Returns null if the URL is already being monitored */
    addMonitor(input: NewMonitor): Monitor | null {
      return db
        .query<Monitor, [string, string, number]>(
          `INSERT INTO monitors (name, url, interval_sec)
           VALUES (?, ?, ?)
           ON CONFLICT (url) DO NOTHING RETURNING ${MONITOR}`,
        )
        .get(input.name, input.url, input.intervalSec);
    },

    deleteMonitor(id: number): boolean {
      const row = db
        .query(
          "DELETE FROM monitors WHERE id = ? RETURNING id",
        )
        .get(id);
      return row !== null;
    },

    /** Pausing also closes the open incident, in silence */
    setPaused(id: number, paused: boolean, now: number) {
      return db.transaction(() => {
        const monitor = db
          .query<Monitor, [number, number]>(
            `UPDATE monitors SET paused = ?, next_check_at = 0
             WHERE id = ? RETURNING ${MONITOR}`,
          )
          .get(paused ? 1 : 0, id);
        if (monitor && paused) {
          db.query(
            `UPDATE incidents SET ended_at = ?
             WHERE monitor_id = ? AND ended_at IS NULL`,
          ).run(now, id);
        }
        return monitor;
      })();
    },

    listMonitors(): Monitor[] {
      return db
        .query<Monitor, []>(
          `SELECT ${MONITOR} FROM monitors ORDER BY name, id`,
        )
        .all();
    },

    countMonitors(): number {
      return db
        .query<{ n: number }, []>(
          "SELECT count(*) AS n FROM monitors",
        )
        .get()!.n;
    },

    /** Monitors whose time has come */
    due(now: number): Monitor[] {
      return db
        .query<Monitor, [number]>(
          `SELECT ${MONITOR} FROM monitors
           WHERE next_check_at <= ? AND paused = 0
           ORDER BY next_check_at`,
        )
        .all(now);
    },

    /**
     * Saves a result and schedules the next visit.
     * Returns false if it no longer exists or is paused.
     */
    recordCheck(m: Monitor, now: number, r: CheckResult) {
      return db.transaction(() => {
        const next = db
          .query(
            `UPDATE monitors SET next_check_at = ?
             WHERE id = ? AND paused = 0 RETURNING id`,
          )
          .get(now + m.intervalSec * 1000, m.id);
        if (!next) return false;
        db.query(
          `INSERT INTO checks (monitor_id, checked_at, ok,
             status_code, latency_ms, reason)
           VALUES (?, ?, ?, ?, ?, ?)`,
        ).run(
          m.id,
          now,
          r.ok ? 1 : 0,
          r.statusCode,
          Math.round(r.latencyMs),
          r.reason,
        );
        return true;
      })();
    },

    /** Results of the latest checks, newest first */
    recentOutcomes(
      monitorId: number,
      limit: number,
    ): boolean[] {
      return db
        .query<{ ok: number }, [number, number]>(
          `SELECT ok FROM checks WHERE monitor_id = ?
           ORDER BY checked_at DESC, id DESC LIMIT ?`,
        )
        .all(monitorId, limit)
        .map((row) => row.ok === 1);
    },

    openIncident(monitorId: number): Incident | null {
      return db
        .query<Incident, [number]>(
          `SELECT ${INCIDENT} FROM incidents
           WHERE monitor_id = ? AND ended_at IS NULL`,
        )
        .get(monitorId);
    },

    startIncident(
      monitorId: number,
      now: number,
      why: string,
    ) {
      return db
        .query<Incident, [number, number, string]>(
          `INSERT INTO incidents
             (monitor_id, started_at, reason)
           VALUES (?, ?, ?) RETURNING ${INCIDENT}`,
        )
        .get(monitorId, now, why)!;
    },

    endIncident(id: number, now: number) {
      return db
        .query<Incident, [number, number]>(
          `UPDATE incidents SET ended_at = ?
           WHERE id = ? RETURNING ${INCIDENT}`,
        )
        .get(now, id)!;
    },

    recentIncidents(limit: number) {
      return db
        .query<Incident & { name: string }, [number]>(
          `SELECT i.id, i.monitor_id AS monitorId, m.name,
             i.started_at AS startedAt, i.ended_at AS endedAt,
             i.reason
           FROM incidents i JOIN monitors m
             ON m.id = i.monitor_id
           ORDER BY i.started_at DESC, i.id DESC LIMIT ?`,
        )
        .all(limit);
    },

    /** For the public page: it never includes the URL */
    statuses(since: number): MonitorStatus[] {
      return db
        .query<MonitorStatus, [number]>(
          `SELECT m.id, m.name,
             CASE
               WHEN m.paused = 1 THEN 'paused'
               WHEN i.id IS NOT NULL THEN 'down'
               WHEN coalesce(max(c.ok), 0) = 0 THEN 'unknown'
               ELSE 'up'
             END AS status,
             avg(c.ok) AS uptime
           FROM monitors m
           LEFT JOIN incidents i
             ON i.monitor_id = m.id AND i.ended_at IS NULL
           LEFT JOIN checks c
             ON c.monitor_id = m.id AND c.checked_at >= ?
           GROUP BY m.id ORDER BY m.name, m.id`,
        )
        .all(since);
    },

    deleteChecksBefore(time: number): number {
      return db
        .query("DELETE FROM checks WHERE checked_at < ?")
        .run(time).changes;
    },
  };
}
