import type { ToolUseBlock } from "../model/types";
import { canonical } from "./canonical";
import type { Verdict } from "./loop";

export interface StuckOptions {
  /** Identical calls before warning */
  warn?: number;
  /** Identical calls before giving up */
  stop?: number;
}

export class StuckError extends Error {}

export function createStuckDetector(
  options: StuckOptions = {},
) {
  const { warn = 3, stop = 6 } = options;
  let seen = new Map<string, number>();

  return {
    /** A change in the world makes repetition reasonable */
    changed() {
      seen = new Map();
    },

    check(call: ToolUseBlock): Verdict {
      const key = `${call.name} ${canonical(call.input)}`;
      const times = (seen.get(key) ?? 0) + 1;
      seen.set(key, times);
      if (times >= stop) {
        throw new StuckError(
          `The same call ${times} times: ${call.name}`,
        );
      }
      if (times >= warn) {
        return {
          allow: false,
          why:
            `this is attempt ${times} of the same call, and ` +
            "nothing has changed since. The result will be " +
            "the same. Write what you know, and try a " +
            "different way, or finish and say what blocks you",
        };
      }
      return { allow: true };
    },
  };
}
