import { addUsage } from "../model/types";
import { compactAbove } from "./compact";
import { trimResults } from "./context";
import {
  type RunOptions,
  type RunResult,
  runAgent,
} from "./loop";

export interface LongOptions extends RunOptions {
  /** Size at which old results are removed */
  trimAbove?: number;
  /** Size at which the conversation is summarized */
  compactAbove?: number;
  /** Turns between two checks of the size */
  stage?: number;
}

/** Like runAgent, for tasks that do not fit in the context */
export async function runLong(
  options: LongOptions,
): Promise<RunResult> {
  const { maxTurns = 100, maxTokens = 2_000_000 } =
    options;
  const { stage = 10 } = options;
  const trimAbove = options.trimAbove ?? 40_000;
  const limit = options.compactAbove ?? 80_000;

  let task = options.task;
  let turns = 0;
  let usage: RunResult["usage"] | null = null;
  for (;;) {
    const spent = usage ? usage.input + usage.output : 0;
    const part = await runAgent({
      ...options,
      task,
      maxTurns: Math.min(stage, maxTurns - turns),
      maxTokens: maxTokens - spent,
      prepare: (messages) =>
        trimResults(messages, { above: trimAbove }),
    });
    turns += part.turns;
    usage = usage
      ? addUsage(usage, part.usage)
      : part.usage;

    const isOver =
      part.status !== "limit" ||
      turns >= maxTurns ||
      usage.input + usage.output >= maxTokens;
    if (isOver) return { ...part, turns, usage };

    const small = await compactAbove(
      options.model,
      trimResults(part.messages, { above: trimAbove }),
      limit,
    );
    if (small) usage = addUsage(usage, small.usage);
    task = small?.messages ?? part.messages;
  }
}
