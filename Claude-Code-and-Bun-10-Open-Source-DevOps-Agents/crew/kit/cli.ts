import { claudeEngine } from "./claude";
import type { Engine } from "./engine";
import { type Gate, openGate } from "./gate";
import { openDatabase, openLedger } from "./ledger";
import { localEngine } from "./local";

export interface Outcome {
  /** False when there is something to look at */
  ok: boolean;
  /** For people, in Markdown */
  text: string;
  /** For programs */
  data?: unknown;
}

export interface Crew {
  engine: Engine;
  gate: Gate;
  /** What comes after the name of the program */
  args: string[];
}

type Env = Record<string, string | undefined>;

/**
 * CREW_ENGINE   "claude" (default), "local", or "stand-in"
 * CREW_MODEL    name of the model. Required for "local"
 * CREW_ANSWERS  folder with the answers, for "stand-in"
 * CREW_DATA     folder for the database. Default ".crew"
 * CREW_DAILY    limit in dollars for each day. Default 5
 */
export function engineFrom(env: Env): Engine {
  const { CREW_ENGINE = "claude", CREW_MODEL: model } =
    env;
  switch (CREW_ENGINE) {
    case "claude":
      return claudeEngine({ model });
    case "local":
      if (!model) throw new Error("Set CREW_MODEL");
      return localEngine({ model, url: env.CREW_URL });
    case "stand-in": {
      const file = `${import.meta.dir}/stand-in.ts`;
      const folder = env.CREW_ANSWERS ?? ".";
      return claudeEngine({
        bin: [process.execPath, file, "--folder", folder],
      });
    }
    default:
      throw new Error(
        `Unknown CREW_ENGINE: ${CREW_ENGINE}`,
      );
  }
}

export async function start(
  agent: string,
  work: (crew: Crew) => Promise<Outcome>,
  env: Env = process.env,
): Promise<never> {
  try {
    const args = process.argv
      .slice(2)
      .filter((a) => a !== "--json");
    const db = openDatabase(
      `${env.CREW_DATA ?? ".crew"}/crew.sqlite`,
    );
    const engine = openLedger(db).watch(
      engineFrom(env),
      agent,
      Number(env.CREW_DAILY ?? 5),
    );
    const outcome = await work({
      engine,
      gate: openGate(db),
      args,
    });
    const isJson = process.argv.includes("--json");
    console.log(
      isJson ? JSON.stringify(outcome) : outcome.text,
    );
    process.exit(outcome.ok ? 0 : 1);
  } catch (error) {
    console.error(
      `${agent} failed: ${(error as Error).message}`,
    );
    process.exit(2);
  }
}
