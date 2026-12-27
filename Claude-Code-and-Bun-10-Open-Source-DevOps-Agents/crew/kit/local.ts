import {
  type Ask,
  type Engine,
  EngineError,
} from "./engine";
import {
  type From,
  type Shape,
  faults,
  toJsonSchema,
} from "./shape";

export interface LocalOptions {
  model: string;
  url?: string;
  timeoutMs?: number;
}

/** Only for questions without tools: it has no hands */
export function localEngine(
  options: LocalOptions,
): Engine {
  const { model, timeoutMs = 10 * 60_000 } = options;
  const { url = "http://localhost:11434" } = options;

  return {
    name: model,
    async ask<const S extends Shape>(job: Ask<S>) {
      if (job.tools?.length || job.mcp) {
        throw new Error(
          "This agent needs tools: use Claude Code",
        );
      }
      const started = performance.now();
      const response = await fetch(
        new URL("/v1/messages", url),
        {
          method: "POST",
          signal: AbortSignal.timeout(timeoutMs),
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "local",
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model,
            max_tokens: 4096,
            system: `${job.role}\nUse the tool "answer" once.`,
            messages: [
              { role: "user", content: job.task },
            ],
            tools: [
              {
                name: "answer",
                description: "Your answer",
                input_schema: toJsonSchema(job.shape),
              },
            ],
          }),
        },
      );
      if (!response.ok) {
        const text = (await response.text()).slice(
          0,
          200,
        );
        throw new EngineError(
          `HTTP ${response.status}: ${text}`,
        );
      }
      const { content } = (await response.json()) as {
        content: { type: string; input?: unknown }[];
      };
      const answer = content.find(
        (b) => b.type === "tool_use",
      );
      const wrong = faults(job.shape, answer?.input);
      if (wrong.length > 0) {
        throw new EngineError(
          `Bad answer. ${wrong.join("; ")}`,
        );
      }
      return {
        value: answer!.input as From<S>,
        usd: 0,
        turns: 1,
        ms: Math.round(performance.now() - started),
      };
    },
  };
}
