import type {
  Block,
  Model,
  ModelRequest,
  ModelResponse,
} from "./types";

export interface HttpModelOptions {
  baseUrl: string;
  model: string;
  apiKey?: string;
  /** Total attempts, including the first */
  attempts?: number;
  timeoutMs?: number;
  /** Marks the stable part of the request as reusable */
  cache?: boolean;
  /** Replaced in tests, so that they do not wait */
  sleep?: (ms: number) => Promise<unknown>;
}

export class ModelError extends Error {
  constructor(
    message: string,
    readonly status: number | null,
    readonly canRetry: boolean,
  ) {
    super(message);
  }
}

/** Seconds to wait, if the server has said it */
function askedWait(res: Response): number | null {
  const seconds = Number(res.headers.get("retry-after"));
  return seconds > 0
    ? Math.min(seconds, 60) * 1000
    : null;
}

export function createHttpModel(
  options: HttpModelOptions,
): Model {
  const {
    attempts = 4,
    timeoutMs = 300_000,
    sleep = Bun.sleep,
  } = options;
  const url = new URL("/v1/messages", options.baseUrl);

  async function once(
    request: ModelRequest,
    signal?: AbortSignal,
  ): Promise<
    | ModelResponse
    | { wait: number | null; error: ModelError }
  > {
    const limit = AbortSignal.timeout(timeoutMs);
    let res: Response;
    try {
      res = await fetch(url, {
        method: "POST",
        signal: signal
          ? AbortSignal.any([signal, limit])
          : limit,
        headers: {
          "content-type": "application/json",
          "anthropic-version": "2023-06-01",
          "x-api-key": options.apiKey ?? "none",
        },
        body: JSON.stringify({
          model: options.model,
          max_tokens: request.maxTokens ?? 4096,
          system: request.system,
          messages: request.messages,
          ...(request.tools?.length && {
            tools: request.tools,
          }),
          ...(options.cache && {
            cache_control: { type: "ephemeral" },
          }),
        }),
      });
    } catch (error) {
      signal?.throwIfAborted(); // we were asked to stop
      const text = (error as Error).message;
      const failure = `No connection with the model: ${text}`;
      return {
        wait: null,
        error: new ModelError(failure, null, true),
      };
    }

    if (!res.ok) {
      const { status } = res;
      const body = (await res.text()).slice(0, 300);
      const canRetry = status === 429 || status >= 500;
      return {
        wait: askedWait(res),
        error: new ModelError(
          `HTTP ${status}: ${body}`,
          status,
          canRetry,
        ),
      };
    }
    const data = (await res.json()) as {
      content: Block[];
      stop_reason: string;
      usage?: Record<string, number | null>;
    };
    const { usage = {} } = data;
    return {
      content: data.content,
      stopReason: data.stop_reason,
      usage: {
        input: usage.input_tokens ?? 0,
        output: usage.output_tokens ?? 0,
        cacheRead: usage.cache_read_input_tokens ?? 0,
        cacheWrite:
          usage.cache_creation_input_tokens ?? 0,
      },
    };
  }

  return {
    name: options.model,
    async complete(request, signal) {
      for (let attempt = 1; ; attempt++) {
        const result = await once(request, signal);
        if (!("error" in result)) return result;
        const { error, wait } = result;
        if (!error.canRetry || attempt >= attempts)
          throw error;
        // 1 s, 2 s, 4 s... with some disorder, so that many
        // clients do not return at the same instant
        const pause = 1000 * 2 ** (attempt - 1);
        await sleep(
          wait ?? pause * (0.75 + Math.random() / 2),
        );
        signal?.throwIfAborted();
      }
    },
  };
}
