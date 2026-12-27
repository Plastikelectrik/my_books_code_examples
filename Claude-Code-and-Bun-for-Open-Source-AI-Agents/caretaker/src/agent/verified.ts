import {
  type Message,
  type Usage,
  addUsage,
} from "../model/types";
import {
  type RunOptions,
  type RunResult,
  runAgent,
} from "./loop";

export type Proof =
  { ok: true } | { ok: false; why: string };

export interface VerifiedResult extends RunResult {
  /** True only if the proof was accepted */
  proved: boolean;
  attempts: number;
}

export async function runUntilProved(
  options: RunOptions & {
    verify(result: RunResult): Promise<Proof>;
    attempts?: number;
  },
): Promise<VerifiedResult> {
  const { verify, attempts = 3, ...rest } = options;
  let task: string | Message[] = rest.task;
  let usage: Usage | null = null;
  let turns = 0;
  let previous = "";

  for (let attempt = 1; ; attempt++) {
    const result = await runAgent({ ...rest, task });
    usage = usage
      ? addUsage(usage, result.usage)
      : result.usage;
    turns += result.turns;
    const end = (
      proved: boolean,
      text = result.text,
    ) => ({
      ...result,
      text,
      usage: usage!,
      turns,
      proved,
      attempts: attempt,
    });
    if (result.status !== "done") return end(false);

    const proof = await verify(result);
    if (proof.ok) return end(true);
    if (attempt >= attempts) return end(false, proof.why);
    if (proof.why === previous) {
      return end(false, `No progress: ${proof.why}`);
    }
    previous = proof.why;
    task = [
      ...result.messages,
      {
        role: "user",
        content: [
          {
            type: "text",
            text:
              "A program checked the work, and it is not " +
              `finished:\n\n${proof.why}\n\n` +
              "Find the cause and continue. If it cannot be " +
              "done, explain why instead of trying to pass " +
              "the check.",
          },
        ],
      },
    ];
  }
}
