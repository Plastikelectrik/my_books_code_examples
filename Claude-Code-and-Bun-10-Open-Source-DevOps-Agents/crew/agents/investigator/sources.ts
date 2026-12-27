export interface Log {
  at: number;
  service: string;
  level: string;
  text: string;
}
export interface Point {
  at: number;
  value: number;
}
export interface Series {
  service: string;
  metric: string;
  points: Point[];
}
export interface Change {
  at: number;
  service: string;
  what: string;
  by: string;
}
export interface Window {
  from: number;
  to: number;
}

export interface Sources {
  logs(
    where: Window & { service?: string; text?: string },
  ): Promise<Log[]>;
  series(where: Window): Promise<Series[]>;
  changes(where: Window): Promise<Change[]>;
}

export const clock = (at: number) =>
  new Date(at).toISOString().slice(11, 19);

/** From a folder with logs.jsonl, metrics.json, changes.json */
export async function openFolder(
  folder: string,
): Promise<Sources> {
  const text = await Bun.file(
    `${folder}/logs.jsonl`,
  ).text();
  const logs = Bun.JSONL.parse(text) as Log[];
  const all: Series[] = await Bun.file(
    `${folder}/metrics.json`,
  ).json();
  const changes: Change[] = await Bun.file(
    `${folder}/changes.json`,
  ).json();
  const inside =
    ({ from, to }: Window) =>
    (x: { at: number }) =>
      x.at >= from && x.at <= to;

  return {
    logs: async ({ service, text, ...window }) =>
      logs
        .filter(inside(window))
        .filter((l) => !service || l.service === service)
        .filter(
          (l) =>
            !text ||
            l.text
              .toLowerCase()
              .includes(text.toLowerCase()),
        ),
    series: async (window) =>
      all.map((s) => ({
        ...s,
        points: s.points.filter(inside(window)),
      })),
    changes: async (window) =>
      changes.filter(inside(window)),
  };
}
