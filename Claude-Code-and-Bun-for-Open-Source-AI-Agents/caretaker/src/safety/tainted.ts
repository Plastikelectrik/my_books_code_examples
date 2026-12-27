import type { Decision, Rule } from "./policy";

/** Forbidden from the moment a stranger's text is read */
export function denyIfTainted(...names: string[]): Rule {
  const set = new Set(names);
  return (call, { tainted }): Decision | null =>
    tainted && set.has(call.name)
      ? {
          action: "deny",
          reason:
            "this run has read text from outside the project",
        }
      : null;
}

/** Free at first, and with approval afterwards */
export function askIfTainted(...names: string[]): Rule {
  const set = new Set(names);
  return (call, { tainted }): Decision | null =>
    tainted && set.has(call.name)
      ? {
          action: "ask",
          reason:
            "it could be the result of what a stranger wrote",
        }
      : null;
}
