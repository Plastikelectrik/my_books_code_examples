import { ModelError } from "./http";
import type { Model, ModelRequest } from "./types";

/** The reasoning of a model is not valid for another one */
function withoutThinking(
  request: ModelRequest,
): ModelRequest {
  return {
    ...request,
    messages: request.messages.map((m) => ({
      ...m,
      content: m.content.filter(
        (b) =>
          b.type !== "thinking" &&
          b.type !== "redacted_thinking",
      ),
    })),
  };
}

export function withFallback(
  models: [Model, ...Model[]],
  options: {
    /** How long we leave alone the one that has failed */
    restMs?: number;
    now?: () => number;
    onChange?(
      from: string,
      to: string,
      why: string,
    ): void;
  } = {},
): Model {
  const {
    restMs = 60_000,
    now = Date.now,
    onChange,
  } = options;
  const restingUntil = new Map<Model, number>();
  let last: Model = models[0];
  let isMixed = false;

  return {
    name: models.map((m) => m.name).join(" or "),
    async complete(request, signal) {
      const awake = models.filter(
        (m) => (restingUntil.get(m) ?? 0) <= now(),
      );
      // If all of them are resting, we try anyway
      const candidates =
        awake.length > 0 ? awake : models;
      let why = "it was resting";
      let error: unknown;
      for (const model of candidates) {
        if (model !== last)
          onChange?.(last.name, model.name, why);
        isMixed ||= model !== last;
        last = model;
        try {
          return await model.complete(
            isMixed ? withoutThinking(request) : request,
            signal,
          );
        } catch (cause) {
          signal?.throwIfAborted();
          const isTheirFault =
            cause instanceof ModelError && cause.canRetry;
          // An error of ours would also fail in the others
          if (!isTheirFault) throw cause;
          error = cause;
          why = cause.message;
          restingUntil.set(model, now() + restMs);
        }
      }
      throw error;
    },
  };
}
