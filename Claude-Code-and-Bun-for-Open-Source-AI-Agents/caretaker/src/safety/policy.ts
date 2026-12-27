import type { ToolUseBlock } from "../model/types";

export type Decision =
  | { action: "allow" }
  | { action: "ask"; reason: string }
  | { action: "deny"; reason: string };

export interface Situation {
  /** The run has read text written by strangers */
  tainted: boolean;
}

/** Returns null if it has nothing to say about this call */
export type Rule = (
  call: ToolUseBlock,
  situation: Situation,
) => Decision | null;

export const allow = (...names: string[]): Rule => {
  const set = new Set(names);
  return (call) =>
    set.has(call.name) ? { action: "allow" } : null;
};

export const deny = (
  reason: string,
  ...names: string[]
): Rule => {
  const set = new Set(names);
  return (call) =>
    set.has(call.name)
      ? { action: "deny", reason }
      : null;
};

export const ask = (
  reason: string,
  ...names: string[]
): Rule => {
  const set = new Set(names);
  return (call) =>
    set.has(call.name) ? { action: "ask", reason } : null;
};

/** Looks at a text parameter of a tool */
export const denyInput = (
  name: string,
  field: string,
  pattern: RegExp,
  reason: string,
): Rule => {
  return (call) => {
    if (call.name !== name) return null;
    const value = (
      call.input as Record<string, unknown>
    )?.[field];
    // If it is not a text, the tool itself will refuse it
    return typeof value === "string" &&
      pattern.test(value)
      ? { action: "deny", reason }
      : null;
  };
};

export function decide(
  rules: Rule[],
  call: ToolUseBlock,
  situation: Situation,
): Decision {
  for (const rule of rules) {
    const decision = rule(call, situation);
    if (decision) return decision;
  }
  return {
    action: "ask",
    reason: "no rule covers this action",
  };
}
