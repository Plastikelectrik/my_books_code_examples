import { runAgent } from "../agent/loop";
import { outcomeTool } from "../agent/outcome";
import { s } from "../agent/schema";
import type { Tool } from "../agent/tool";
import type { Model } from "../model/types";

export interface WorkerKind {
  /** What the orchestrator reads in order to choose it */
  purpose: string;
  system: string;
  /** New tools for each run: they may have their own state */
  tools(): Tool[];
  model?: Model;
  maxTurns?: number;
}

export interface WorkerReport {
  finished: boolean;
  answer: string;
  /** Where it can be checked: "src/a.ts:12" */
  evidence: string[];
  /** What it did not look at, or is not sure about */
  gaps: string[];
}

const RETURN = `Your reader has not seen what you have read,
and will only receive what you put in the tool "report". Call
it once, at the end. Say what you did not check: a gap that you
mention is useful, and a gap that you hide is an error.`;

export async function runWorker(
  kind: WorkerKind,
  model: Model,
  brief: string,
  signal?: AbortSignal,
): Promise<WorkerReport> {
  const report = outcomeTool({
    name: "report",
    description: "Deliver your conclusion",
    input: s.object({
      answer: s.string(
        "the conclusion, in 1 to 5 lines",
        1500,
      ),
      evidence: s.list(
        "where it can be checked",
        s.string('for example "src/a.ts:12"', 200),
      ),
      gaps: s.list(
        "what you did not look at, or doubt",
        s.string("a gap", 200),
      ),
    }),
  });
  const result = await runAgent({
    model: kind.model ?? model,
    system: `${kind.system}\n\n${RETURN}`,
    tools: [...kind.tools(), report.tool],
    task: brief,
    maxTurns: kind.maxTurns ?? 15,
    signal,
  });
  const value = report.value();
  if (value) return { finished: true, ...value };
  return {
    finished: false,
    answer: `The worker did not finish: ${result.text}`,
    evidence: [],
    gaps: ["everything that was requested"],
  };
}
