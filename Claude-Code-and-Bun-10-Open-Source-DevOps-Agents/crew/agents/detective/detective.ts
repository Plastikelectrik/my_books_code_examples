import type { Outcome } from "../../kit/cli";
import {
  CITATION,
  RULES,
  createDossier,
} from "../../kit/dossier";
import type { Engine } from "../../kit/engine";
import { clues, readLog } from "./log";
import { type Memory, fingerprint } from "./memory";

export const KINDS = [
  "code",
  "test",
  "dependency",
  "configuration",
  "infrastructure",
  "unknown",
] as const;

const ROLE = `You find out why a pipeline failed. Your reader is
a developer in a hurry.

${RULES}

The kinds:
- code: it does not compile, or lint refuses it
- test: a test found a difference
- dependency: installing or resolving packages
- configuration: the pipeline or its settings are wrong
- infrastructure: network, disk, memory, or another service
- unknown: the evidence does not say`;

const SHAPE = {
  type: "object",
  fields: {
    kind: { type: "string", enum: KINDS },
    cause: {
      type: "string",
      about: "one sentence, no jargon",
    },
    next: {
      type: "string",
      about: "the first thing to do",
    },
    proof: { type: "array", max: 4, items: CITATION },
  },
} as const;

export interface Case {
  log: string;
  /** The changes since it last worked, if they are known */
  diff?: string;
  secrets?: string[];
}

export async function investigate(
  engine: Engine,
  { log, diff, secrets }: Case,
  memory?: Memory,
): Promise<Outcome> {
  const failed = readLog(log).filter((s) => s.failed);
  // The first step that fails drags the others with it
  const step = failed[0];
  if (!step)
    return { ok: true, text: "No step has failed." };

  const found = clues(step);
  const parts = found.length
    ? found
    : [step.lines.slice(-30).join("\n")];
  const print = fingerprint(parts);
  const known = memory?.recall(print);
  if (known) {
    const { report, times } = known;
    const note = `*Seen ${times} times. No model was used.*`;
    return { ok: false, text: `${report}\n\n${note}` };
  }

  const dossier = createDossier({ secrets });
  for (const part of parts) {
    dossier.add(
      `log of the step "${step.name}"`,
      part,
      3000,
    );
  }
  if (diff) {
    dossier.add(
      "changes since it last worked",
      diff,
      8000,
    );
  }
  const { value } = await engine.ask({
    role: ROLE,
    task: `Why did "${step.name}" fail?\n\n${dossier.render()}`,
    shape: SHAPE,
  });

  const faults = dossier.unfounded(value.proof);
  const isSure =
    value.kind !== "unknown" && faults.length === 0;
  if (!isSure) {
    // Without proof, we show the evidence and not the opinion
    const reason =
      faults.join("; ") || "it was not clear";
    return {
      ok: false,
      text: `## ${step.name}

I could not establish the cause (${reason}). Start here:

\`\`\`
${dossier.text("E1")}
\`\`\``,
      data: { kind: "unknown", print },
    };
  }

  // Pressing "retry" is our decision, and not the model's
  const canRetry = value.kind === "infrastructure";
  const text = [
    `## ${value.cause}`,
    `**Step:** ${step.name}  \n**Kind:** ${value.kind}`,
    ...value.proof.map(
      (p) => `> ${p.quote.replace(/\s+/g, " ")}`,
    ),
    `**Next:** ${value.next}`,
    canRetry
      ? "It may work if you run it again."
      : "Running it again will not help.",
  ].join("\n\n");
  memory?.save(print, text);
  return {
    ok: false,
    text,
    data: { kind: value.kind, print },
  };
}
