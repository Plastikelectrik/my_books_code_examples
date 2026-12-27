export type Status = "up" | "down" | "unknown" | "paused";

export interface Monitor {
  id: number;
  name: string;
  url: string;
  intervalSec: number;
}

/** The result of one visit to a site */
export interface CheckResult {
  ok: boolean;
  statusCode: number | null;
  latencyMs: number;
  /** Why it failed, in words for a person. Null when ok */
  reason: string | null;
}

export interface Incident {
  id: number;
  monitorId: number;
  startedAt: number;
  endedAt: number | null;
  reason: string;
}

/** What the public page needs to know about a monitor */
export interface MonitorStatus {
  id: number;
  name: string;
  status: Status;
  /** Share of successful checks, from 0 to 1. Null: no data */
  uptime: number | null;
}
