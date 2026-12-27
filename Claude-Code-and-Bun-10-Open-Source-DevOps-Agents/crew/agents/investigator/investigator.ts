import { mkdtemp, rm } from "node:fs/promises";
import type { Outcome } from "../../kit/cli";
import { CITATION, RULES } from "../../kit/dossier";
import type { Engine } from "../../kit/engine";
import { type Onset, timeline } from "./onset";
import type { Piece } from "./server";
import {
  type Change,
  clock,
  openFolder,
} from "./sources";

const ROLE = `You investigate an incident that is happening now.
You receive the order in which the metrics went mad, and the
recent changes. Use the tools to look for the cause.

${RULES}

- The pieces of evidence are the answers of the tools: Q1, Q2...
- Work backwards from the first metric. Ask what happened just
  before it.
- A cause comes before its effect. Discard what came later.
- Look also for evidence AGAINST your favorite suspect.
- Give up to three suspects, from more to less probable. One is
  enough if it is clear, and none if nothing is.`;

const SHAPE = {
  type: "object",
  fields: {
    story: {
      type: "string",
      about: "what happened, 2 to 5 sentences",
    },
    suspects: {
      type: "array",
      max: 3,
      items: {
        type: "object",
        fields: {
          what: {
            type: "string",
            about: "the possible cause",
          },
          when: {
            type: "string",
            about: 'time, like "14:02"',
          },
          check: {
            type: "string",
            about: "how to confirm it",
          },
          proof: {
            type: "array",
            max: 4,
            items: CITATION,
          },
        },
      },
    },
  },
} as const;

export interface Suspect {
  what: string;
  when: string;
  check: string;
  proof: { item: string; quote: string }[];
}

const squash = (t: string) =>
  t.replace(/\s+/g, " ").toLowerCase();

/** Why a suspect cannot be believed. Null if it can */
export function alibi(
  suspect: Suspect,
  first: Onset,
  pieces: Piece[],
  day: string,
): string | null {
  const at = Date.parse(
    `${day}T${suspect.when.padEnd(8, ":00")}Z`,
  );
  if (Number.isNaN(at)) return "it does not say when";
  // One minute of margin: the metrics have that resolution
  if (at > first.at + 60_000) {
    const start = clock(first.at).slice(0, 5);
    return `it happened at ${suspect.when}, after ${start}`;
  }
  if (suspect.proof.length === 0)
    return "there is no proof";
  for (const { item, quote } of suspect.proof) {
    const text = pieces.find((p) => p.id === item)?.text;
    const isReal =
      text !== undefined &&
      quote.length >= 10 &&
      squash(text).includes(squash(quote));
    if (!isReal) return `${item} does not say that`;
  }
  return null;
}

export async function investigate(
  engine: Engine,
  folder: string,
  {
    day,
    calm,
    to,
  }: { day: string; calm: string; to: string },
): Promise<Outcome> {
  const moment = (time: string) =>
    Date.parse(`${day}T${time}:00Z`);
  const sources = await openFolder(folder);
  const window = {
    from: moment(calm) - 3_600_000,
    to: moment(to),
  };
  const events = timeline(
    await sources.series(window),
    moment(calm),
  );
  const [first] = events;
  if (!first)
    return { ok: true, text: "No metric has gone mad." };
  const changes = await sources.changes(window);

  const work = await mkdtemp("/tmp/incident-");
  const file = `${work}/evidence.jsonl`;
  const showOnset = (o: Onset) =>
    [
      `${clock(o.at)} ${o.service}/${o.metric}:`,
      `${o.normal} -> ${o.worst}`,
    ].join(" ");
  const showChange = (c: Change) => {
    // The alibi of the clock, before anybody accuses anybody
    const late =
      c.at > first.at + 60_000
        ? " [AFTER THE START]"
        : "";
    return `${clock(c.at)} ${c.service}: ${c.what}${late}`;
  };
  try {
    const server = `${import.meta.dir}/server.ts`;
    const { value } = await engine.ask({
      role: ROLE,
      task: `Metrics, in the order in which they went mad:
${events.map(showOnset).join("\n")}

Changes in the last hours:
${changes.map(showChange).join("\n") || "none"}`,
      shape: SHAPE,
      mcp: {
        config: {
          mcpServers: {
            incident: {
              command: process.execPath,
              args: [server, folder, day, file],
            },
          },
        },
        tools: [
          "mcp__incident__search_logs",
          "mcp__incident__read_metric",
          "mcp__incident__list_changes",
        ],
      },
      turns: 30,
      usd: 2,
    });

    const evidence = Bun.file(file);
    const pieces = (await evidence.exists())
      ? (Bun.JSONL.parse(
          await evidence.text(),
        ) as Piece[])
      : [];
    const judged = value.suspects.map((s) => ({
      ...s,
      alibi: alibi(s, first, pieces, day),
    }));
    const good = judged.filter((s) => !s.alibi);
    const bad = judged.filter((s) => s.alibi);
    const text = [
      "## Timeline",
      events.map((o) => `- ${showOnset(o)}`).join("\n"),
      ...(good.length
        ? ["## What seems to have happened", value.story]
        : ["## Nobody has been proved guilty"]),
      ...good.map(
        (s, i) =>
          `**${i + 1}. ${s.what}** (${s.when})\n` +
          s.proof
            .map((p) => `> [${p.item}] ${p.quote}`)
            .join("\n") +
          `\n\nTo confirm it: ${s.check}`,
      ),
      ...(bad.length
        ? [
            "## Discarded",
            bad
              .map((s) => `- ${s.what}: ${s.alibi}`)
              .join("\n"),
          ]
        : []),
      `*${pieces.length} questions to the sources.*`,
    ].join("\n\n");
    return {
      ok: false,
      text,
      data: { events, good, bad, pieces },
    };
  } finally {
    await rm(work, { recursive: true });
  }
}
