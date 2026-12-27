import type { Store } from "../db/store";
import type { Monitor } from "../types";
import { FAILURES_TO_OPEN, decide } from "./decide";
import type { Alert, Notify } from "./notify";
import type { Probe } from "./probe";

const MAX_AT_ONCE = 5;

export interface EngineOptions {
  store: Store;
  probe: Probe;
  notify: Notify;
  now?: () => number;
  /** Called after each result has been saved */
  onChange?: () => void;
}

export function createEngine(options: EngineOptions) {
  const {
    store,
    probe,
    notify,
    now = Date.now,
  } = options;
  const visiting = new Set<number>();
  const pending = new Set<Promise<unknown>>();
  let stopped = false;

  /** Remembers a task so that we can wait for it */
  function track(task: Promise<unknown>) {
    const safe = task.catch((error) =>
      console.error(error),
    );
    pending.add(safe);
    void safe.then(() => pending.delete(safe));
  }

  function updateIncident(monitor: Monitor, why: string) {
    const open = store.openIncident(monitor.id);
    const outcomes = store.recentOutcomes(
      monitor.id,
      FAILURES_TO_OPEN,
    );
    const decision = decide(outcomes, open !== null);
    if (decision === "wait") return;

    const incident =
      decision === "open"
        ? store.startIncident(monitor.id, now(), why)
        : store.endIncident(open!.id, now());
    const alert: Alert = {
      type:
        decision === "open"
          ? "incident.opened"
          : "incident.closed",
      monitor: monitor.name,
      reason: incident.reason,
      startedAt: incident.startedAt,
      endedAt: incident.endedAt,
    };
    // Not awaited: a slow webhook must not delay the checks
    track(notify(alert));
  }

  async function visit(monitor: Monitor) {
    visiting.add(monitor.id);
    try {
      const result = await probe(monitor.url);
      if (!store.recordCheck(monitor, now(), result))
        return;
      updateIncident(monitor, result.reason ?? "");
      options.onChange?.();
    } finally {
      visiting.delete(monitor.id);
    }
    tick(); // a place is free
  }

  function tick() {
    if (stopped) return;
    const free = MAX_AT_ONCE - visiting.size;
    const next = store
      .due(now())
      .filter((monitor) => !visiting.has(monitor.id))
      .slice(0, free);
    for (const monitor of next) track(visit(monitor));
  }

  return {
    tick,
    /** Waits for the visits and alerts in progress */
    async idle() {
      while (pending.size > 0) await Promise.all(pending);
    },
    async stop() {
      stopped = true;
      await this.idle();
    },
  };
}
