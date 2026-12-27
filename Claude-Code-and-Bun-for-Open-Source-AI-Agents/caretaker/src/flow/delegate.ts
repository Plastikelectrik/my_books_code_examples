import { s } from "../agent/schema";
import {
  type Tool,
  ToolError,
  defineTool,
} from "../agent/tool";
import type { Model } from "../model/types";
import {
  type WorkerKind,
  type WorkerReport,
  runWorker,
} from "./worker";

export interface TeamOptions {
  model: Model;
  workers: Record<string, WorkerKind>;
  /** How many can be created in the whole run */
  maxWorkers?: number;
  /** How many at the same time */
  atOnce?: number;
}

export function format(report: WorkerReport): string {
  const list = (title: string, items: string[]) =>
    items.length > 0
      ? `\n${title}:\n${items.map((i) => `- ${i}`).join("\n")}`
      : "";
  return (
    report.answer +
    list("Evidence", report.evidence) +
    list("Not checked", report.gaps)
  );
}

export function delegateTool(options: TeamOptions): Tool {
  const {
    workers,
    maxWorkers = 12,
    atOnce = 4,
  } = options;
  const names = Object.keys(workers);
  let created = 0;
  let running = 0;
  const waiting: (() => void)[] = [];

  return defineTool({
    name: "delegate",
    description:
      "Give a task to a worker, which works alone and " +
      "returns a short report. Ask for several in the same " +
      "turn if they are independent. The worker does not " +
      "know this conversation: explain the objective, what " +
      "is already known, where to look, and what to " +
      "return. Workers:\n" +
      names
        .map((n) => `- ${n}: ${workers[n]!.purpose}`)
        .join("\n"),
    input: s.object({
      worker: s.oneOf("which one", names),
      brief: s.string(
        "everything that it needs to know",
        6000,
      ),
    }),
    readOnly: true, // so the loop launches them together
    async run({ worker, brief }, { signal }) {
      if (brief.length < 80) {
        throw new ToolError(
          "brief: too short. The worker knows nothing of this",
        );
      }
      if (created >= maxWorkers) {
        throw new ToolError(
          "No more workers are available. Finish with what " +
            "you know, and say what was not checked",
        );
      }
      created++;
      if (running >= atOnce) {
        await new Promise<void>((resolve) =>
          waiting.push(resolve),
        );
      } else {
        running++;
      }
      try {
        const kind = workers[worker]!;
        const { model } = options;
        return format(
          await runWorker(kind, model, brief, signal),
        );
      } finally {
        // It passes its place to the next one, if there is any
        const next = waiting.shift();
        if (next) next();
        else running--;
      }
    },
  });
}
