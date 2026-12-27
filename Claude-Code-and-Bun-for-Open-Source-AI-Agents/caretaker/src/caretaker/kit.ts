import type { Database } from "bun:sqlite";
import { appendFileSync, mkdirSync } from "node:fs";
import type { Tool } from "../agent/tool";
import type { Forge } from "../forge/types";
import type { Model } from "../model/types";
import {
  durableModel,
  durableTools,
} from "../runs/durable";
import { openJournal } from "../runs/journal";
import {
  type Checkout,
  checkout,
} from "../tools/checkout";
import { type Trace, createTrace } from "../trace/trace";
import type { Fix } from "./repair";
import type { Evidence } from "./reproduce";

export type Repairer = (
  app: Caretaker,
  run: string,
  round: number,
  evidence: Evidence,
  feedback: string,
  signal: AbortSignal,
) => Promise<Fix | null>;

export interface Caretaker {
  db: Database;
  model: Model;
  /** For simple questions. If it is missing, the main one */
  small?: Model;
  /** Another way of repairing. See Chapter 20 */
  repair?: Repairer;
  forge: Forge;
  /** A clone of the project, only for reading */
  repository: string;
  /** The commit on which a run works, from start to end */
  revision?: string;
  /** Installs what the tests need. It has a network */
  setup?(folder: string): Promise<void>;
  /** Where the branches are published */
  remote: string;
  /** Credentials for Git, which only the publisher uses */
  gitEnv?: Record<string, string>;
  /** Folder for the traces */
  traces: string;
  secrets: string[];
  version: string;
  /** Private notice to the people of the project */
  notify(text: string): Promise<void>;
}

/** A disposable copy, ready to execute the tests */
export async function openCopy(
  app: Caretaker,
): Promise<Checkout> {
  const copy = await checkout(
    app.repository,
    app.revision,
  );
  await app.setup?.(copy.space.root);
  return copy;
}

export interface Kit {
  model: Model;
  tools(tools: Tool[], repeat?: string[]): Tool[];
  trace: Trace;
}

export function openKit(
  app: Caretaker,
  run: string,
  stage: string,
): Kit {
  mkdirSync(app.traces, { recursive: true });
  const file = `${app.traces}/${run}-${stage}.jsonl`;
  const trace = createTrace({
    write: (line) => appendFileSync(file, `${line}\n`),
    secrets: app.secrets,
  });
  trace.save({
    type: "start",
    name: stage,
    version: app.version,
  });
  const journal = openJournal(app.db, `${run}/${stage}`);
  return {
    trace,
    // The trace is inside: it sees only what is paid for
    model: durableModel(trace.model(app.model), journal),
    tools: (tools, repeat) =>
      durableTools(trace.tools(tools), journal, {
        repeat,
      }),
  };
}
