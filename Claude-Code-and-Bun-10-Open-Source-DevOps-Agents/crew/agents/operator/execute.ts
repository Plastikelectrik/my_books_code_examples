import type { Database } from "bun:sqlite";
import { run } from "../../kit/run";
import type { Step } from "./runbook";

export type State =
  "doing" | "done" | "undone" | "failed";
export interface Entry {
  step: number;
  name: string;
  state: State;
  output: string;
}
export interface Ending {
  result: "completed" | "undone" | "stuck";
  why: string;
  entries: Entry[];
}

export function openJournal(db: Database) {
  db.run(`CREATE TABLE IF NOT EXISTS steps (
    job TEXT NOT NULL,
    step INTEGER NOT NULL,
    name TEXT NOT NULL,
    state TEXT NOT NULL,
    output TEXT NOT NULL,
    PRIMARY KEY (job, step)
  ) STRICT`);
  return {
    write: (
      job: string,
      { step, name, state, output }: Entry,
    ) =>
      void db
        .query(
          `INSERT INTO steps VALUES (?, ?, ?, ?, ?)
           ON CONFLICT (job, step) DO UPDATE
           SET state = excluded.state,
               output = excluded.output`,
        )
        .run(job, step, name, state, output),
    read: (job: string) =>
      db
        .query<Entry, [string]>(
          `SELECT step, name, state, output FROM steps
           WHERE job = ? ORDER BY step`,
        )
        .all(job),
  };
}
export type Journal = ReturnType<typeof openJournal>;

export async function execute(
  job: string,
  steps: Step[],
  journal: Journal,
  options: { cwd: string; pauseMs?: number },
): Promise<Ending> {
  const { cwd, pauseMs = 2000 } = options;
  const end = (
    result: Ending["result"],
    why: string,
  ): Ending => ({
    result,
    why,
    entries: journal.read(job),
  });
  const command = async (words: string[]) => {
    const { code, out, err } = await run(words, {
      cwd,
      timeoutMs: 300_000,
    });
    return {
      ok: code === 0,
      text: (out + err).trim().slice(-500),
    };
  };

  const past = new Map(
    journal.read(job).map((e) => [e.step, e]),
  );
  if (
    [...past.values()].some((e) => e.state === "undone")
  ) {
    return end("undone", "This job was already undone");
  }
  const halfway = [...past.values()].find(
    (e) => e.state === "doing",
  );
  if (halfway) {
    // Repeating it, or undoing it, could make things worse
    return end(
      "stuck",
      `"${halfway.name}" was left halfway`,
    );
  }

  async function check(
    step: Step,
  ): Promise<string | null> {
    if (!step.verify) return null;
    const { retries = 1 } = step;
    for (let attempt = 1; ; attempt++) {
      const { ok, text } = await command(step.verify);
      if (ok) return null;
      if (attempt >= retries)
        return text || "the check failed";
      await Bun.sleep(pauseMs);
    }
  }

  /** From the last one to the first */
  async function goBack(
    from: number,
  ): Promise<string | null> {
    for (let i = from; i >= 0; i--) {
      const { name, undo } = steps[i]!;
      if (!undo) continue;
      const { ok, text } = await command(undo);
      const state = ok ? "undone" : "failed";
      journal.write(job, {
        step: i,
        name,
        state,
        output: text,
      });
      if (!ok)
        return `"${name}" could not be undone: ${text}`;
    }
    return null;
  }

  for (const [i, step] of steps.entries()) {
    if (past.get(i)?.state === "done") continue;
    const note = (state: State, output: string) =>
      journal.write(job, {
        step: i,
        name: step.name,
        state,
        output,
      });
    note("doing", "");
    const { ok, text } = await command(step.do);
    const problem = ok
      ? await check(step)
      : text || "it failed";
    if (problem === null) {
      note("done", text);
      continue;
    }
    note("failed", problem);
    const worse = await goBack(i);
    return worse
      ? end("stuck", worse)
      : end("undone", `"${step.name}": ${problem}`);
  }
  return end("completed", "All the steps were verified");
}
