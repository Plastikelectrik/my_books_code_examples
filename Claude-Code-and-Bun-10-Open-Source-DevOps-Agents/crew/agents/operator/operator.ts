import type { Outcome } from "../../kit/cli";
import type { Engine } from "../../kit/engine";
import type { Gate } from "../../kit/gate";
import { choose } from "./choose";
import { type Journal, execute } from "./execute";
import { type Runbook, type Step, fill } from "./runbook";

interface Job {
  runbook: string;
  steps: Step[];
}
const line = (words: string[]) => words.join(" ");

/** From an alert to a proposal with the exact commands */
export async function propose(
  engine: Engine,
  gate: Gate,
  books: Map<string, Runbook>,
  alert: string,
): Promise<Outcome> {
  const choice = await choose(engine, alert, books);
  if ("none" in choice) {
    const text = `No runbook applies. ${choice.none}`;
    return { ok: false, text };
  }
  const { book, values, why } = choice;
  const steps = fill(book, values);
  const list = steps.map(
    ({ name, do: words, undo }, i) => {
      const back = undo
        ? `undo: ${line(undo)}`
        : "(no way back)";
      return `${i + 1}. ${name}\n   ${line(words)}\n   ${back}`;
    },
  );
  const plan = list.join("\n");
  const summary = `## ${book.name}\n\n${why}\n\n${plan}`;
  // The time makes each alert a different proposal
  const payload = {
    runbook: book.name,
    steps,
    at: Date.now(),
  };
  const { id } = gate.propose(
    "runbook",
    summary,
    payload,
  );
  return {
    ok: false,
    text: `${summary}\n\nTo do it: operator run ${id}`,
    data: { id },
  };
}

/** After the approval. Each approval serves only once */
export async function carryOut(
  gate: Gate,
  journal: Journal,
  id: string,
  cwd: string,
  options: { pauseMs?: number } = {},
): Promise<Outcome> {
  const { steps } = gate.spend(id) as Job;
  const ending = await execute(id, steps, journal, {
    cwd,
    ...options,
  });
  const SIGN = {
    doing: "?",
    done: "x",
    undone: "<",
    failed: "!",
  };
  const list = ending.entries
    .map((e) => `[${SIGN[e.state]}] ${e.name}`)
    .join("\n");
  const title = {
    completed: "Completed",
    undone: "It failed, and everything was undone",
    stuck: "STUCK: a person is needed now",
  }[ending.result];
  return {
    ok: ending.result === "completed",
    text: `## ${title}\n\n${ending.why}\n\n${list}`,
    data: ending,
  };
}
