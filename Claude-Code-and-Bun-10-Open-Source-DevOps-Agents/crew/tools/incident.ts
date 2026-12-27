import { dice } from "../kit/fool";
import type {
  Change,
  Log,
  Series,
} from "../agents/investigator/sources";

export const DAY = "2027-01-12";
const at = (time: string) =>
  Date.parse(`${DAY}T${time}:00Z`);
const MINUTE = 60_000;

/** An incident with a cause at 14:02, and an innocent at 14:11 */
export function makeIncident() {
  const roll = dice(42);
  const start = at("13:00");
  const minutes = 90;
  const series = (
    service: string,
    metric: string,
    normal: number,
    from: string,
    worst: number,
  ): Series => ({
    service,
    metric,
    points: Array.from({ length: minutes }, (_, i) => {
      const time = start + i * MINUTE;
      const passed = Math.max(
        0,
        (time - at(from)) / MINUTE + 1,
      );
      const grown = Math.min(1, passed / 5);
      const noise = (roll() - 0.5) * normal * 0.06;
      const value =
        normal + (worst - normal) * grown + noise;
      return {
        at: time,
        value: Math.round(value * 100) / 100,
      };
    }),
  });
  const metrics = [
    series(
      "checkout",
      "errors_per_minute",
      2,
      "14:09",
      180,
    ),
    series("cache", "hit_percent", 94, "14:03", 21),
    series("database", "connections", 40, "14:06", 100),
    series("web", "latency_ms", 120, "14:10", 2400),
  ];
  const changes: Change[] = [
    {
      at: at("13:20"),
      service: "mailer",
      what: "version 2.4 deployed",
      by: "leo",
    },
    {
      at: at("14:02"),
      service: "cache",
      what: "config: product_ttl from 3600 to 36",
      by: "ada",
    },
    {
      at: at("14:11"),
      service: "web",
      what: "version 8.1 deployed",
      by: "bob",
    },
  ];
  const logs: Log[] = [];
  const log = (
    time: number,
    service: string,
    level: string,
    text: string,
  ) => logs.push({ at: time, service, level, text });
  for (let i = 0; i < minutes; i++) {
    const time = start + i * MINUTE;
    log(
      time,
      "web",
      "info",
      `GET /products 200 in ${100 + i}ms`,
    );
    if (time >= at("14:03")) {
      log(
        time + 5000,
        "cache",
        "warn",
        "evicted 4100 expired keys",
      );
    }
    if (time >= at("14:07")) {
      const text =
        "remaining connection slots are reserved";
      log(time + 9000, "database", "error", text);
    }
    if (time >= at("14:09")) {
      const text =
        "timeout waiting for a database connection";
      log(time + 12_000, "checkout", "error", text);
    }
  }
  return { metrics, changes, logs };
}

export async function writeIncident(
  folder: string,
): Promise<void> {
  const { metrics, changes, logs } = makeIncident();
  const json = (value: unknown) => JSON.stringify(value);
  await Bun.write(
    `${folder}/metrics.json`,
    json(metrics),
  );
  await Bun.write(
    `${folder}/changes.json`,
    json(changes),
  );
  await Bun.write(
    `${folder}/logs.jsonl`,
    `${logs.map(json).join("\n")}\n`,
  );
}

if (import.meta.main)
  await writeIncident("samples/incident");
