import {
  type Block,
  type Message,
  type Model,
  NO_USAGE,
  type ToolResultBlock,
  type ToolUseBlock,
  type Usage,
  addUsage,
  textOf,
} from "../model/types";
import { type Tool, ToolError } from "./tool";

export type Status =
  | "done" // the model has finished
  | "limit" // we have stopped it
  | "refused" // the model has declined
  | "failed"; // the answer cannot be used

export interface RunResult {
  status: Status;
  /** The final answer, or the reason for stopping */
  text: string;
  messages: Message[];
  usage: Usage;
  turns: number;
}

export type RunEvent =
  | {
      type: "turn";
      turn: number;
      usage: Usage;
      content: Block[];
    }
  | {
      type: "tool";
      call: ToolUseBlock;
      result: string;
      ok: boolean;
    };

/** What to do with a call before executing it */
export type Verdict =
  { allow: true } | { allow: false; why: string };

export interface RunOptions {
  model: Model;
  system: string;
  tools: Tool[];
  /** A new task, or a conversation to continue */
  task: string | Message[];
  maxTurns?: number;
  maxTokens?: number;
  signal?: AbortSignal;
  onEvent?(event: RunEvent): void;
  /** Permissions. See Chapter 9 */
  beforeTool?(
    call: ToolUseBlock,
    tool: Tool,
  ): Promise<Verdict>;
  /** Adjusts what is sent to the model. See Chapter 6 */
  prepare?(
    messages: Message[],
  ): Message[] | Promise<Message[]>;
}

export async function runAgent(
  options: RunOptions,
): Promise<RunResult> {
  const {
    model,
    tools,
    maxTurns = 30,
    onEvent,
  } = options;
  const { maxTokens = 500_000 } = options;
  const signal =
    options.signal ?? new AbortController().signal;
  const byName = new Map(
    tools.map((t) => [t.spec.name, t]),
  );
  const messages: Message[] =
    typeof options.task === "string"
      ? [
          {
            role: "user",
            content: [
              { type: "text", text: options.task },
            ],
          },
        ]
      : [...options.task];
  let usage = NO_USAGE;
  let turns = 0;
  const end = (
    status: Status,
    text: string,
  ): RunResult => ({
    status,
    text,
    messages,
    usage,
    turns,
  });

  async function execute(
    call: ToolUseBlock,
  ): Promise<ToolResultBlock> {
    const answer = (
      content: string,
      ok: boolean,
    ): ToolResultBlock => {
      onEvent?.({
        type: "tool",
        call,
        result: content,
        ok,
      });
      return {
        type: "tool_result",
        tool_use_id: call.id,
        content: content || "(no output)",
        ...(!ok && { is_error: true }),
      };
    };
    const tool = byName.get(call.name);
    if (!tool) {
      const names = [...byName.keys()].join(", ");
      return answer(
        `There is no "${call.name}". Use: ${names}`,
        false,
      );
    }
    const verdict = await options.beforeTool?.(
      call,
      tool,
    );
    if (verdict && !verdict.allow) {
      return answer(`Not allowed: ${verdict.why}`, false);
    }
    try {
      return answer(
        await tool.run(call.input, { signal }),
        true,
      );
    } catch (error) {
      signal.throwIfAborted();
      // Expected errors are explained to the model. The others
      // are errors of ours, and must not be hidden
      if (!(error instanceof ToolError)) throw error;
      return answer(error.message, false);
    }
  }

  for (;;) {
    signal.throwIfAborted();
    if (turns >= maxTurns) {
      return end(
        "limit",
        `Stopped after ${maxTurns} turns`,
      );
    }
    if (usage.input + usage.output >= maxTokens) {
      return end(
        "limit",
        `Stopped after ${maxTokens} tokens`,
      );
    }

    const ready =
      (await options.prepare?.(messages)) ?? messages;
    const response = await model.complete(
      {
        system: options.system,
        messages: ready,
        tools: tools.map((t) => t.spec),
      },
      signal,
    );
    turns++;
    usage = addUsage(usage, response.usage);
    const { content, stopReason } = response;
    onEvent?.({
      type: "turn",
      turn: turns,
      usage: response.usage,
      content,
    });
    messages.push({ role: "assistant", content });

    if (stopReason === "end_turn") {
      const text = textOf(content);
      return text
        ? end("done", text)
        : end("failed", "Empty answer");
    }
    if (stopReason === "refusal") {
      return end(
        "refused",
        textOf(content) || "The model declined",
      );
    }
    if (stopReason === "pause_turn") continue;
    if (stopReason !== "tool_use") {
      return end(
        "failed",
        `Unexpected end: ${stopReason}`,
      );
    }

    const calls = content.filter(
      (b) => b.type === "tool_use",
    );
    const parallel = calls.every(
      (c) => byName.get(c.name)?.readOnly,
    );
    const results: ToolResultBlock[] = [];
    if (parallel) {
      results.push(
        ...(await Promise.all(calls.map(execute))),
      );
    } else {
      for (const call of calls)
        results.push(await execute(call));
    }
    messages.push({ role: "user", content: results });
  }
}
