import type { Model, ModelResponse } from "./types";

/** Chance that can be repeated: with a seed */
export function createRandom(seed: number) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    chance: (p: number) => next() < p,
    pick: <T>(list: readonly T[]): T =>
      list[Math.floor(next() * list.length)]!,
  };
}
export type Random = ReturnType<typeof createRandom>;

export interface Faults {
  /** The request fails */
  error?: number;
  /** The answer is cut off by the limit of tokens */
  cut?: number;
  /** It says nothing */
  empty?: number;
  delayMs?: number;
}

export function chaosModel(
  model: Model,
  random: Random,
  faults: Faults,
): Model {
  const {
    error = 0,
    cut = 0,
    empty = 0,
    delayMs = 0,
  } = faults;
  return {
    name: `${model.name} (unreliable)`,
    async complete(
      request,
      signal,
    ): Promise<ModelResponse> {
      if (delayMs)
        await Bun.sleep(random.next() * delayMs);
      if (random.chance(error))
        throw new Error("chaos: network");
      const response = await model.complete(
        request,
        signal,
      );
      if (random.chance(cut)) {
        return { ...response, stopReason: "max_tokens" };
      }
      if (random.chance(empty)) {
        return {
          ...response,
          content: [],
          stopReason: "end_turn",
        };
      }
      return response;
    },
  };
}
