import type { RunOptions, Verdict } from "../agent/loop";
import type { createStuckDetector } from "../agent/stuck";
import type { Approval, Approvals } from "./approvals";
import { type Rule, decide } from "./policy";

/** The run cannot continue until a person answers */
export class Suspended extends Error {
  constructor(readonly approval: Approval) {
    super(`Waiting for approval ${approval.id}`);
  }
}

export interface GateOptions {
  run: string;
  rules: Rule[];
  approvals: Approvals;
  stuck?: ReturnType<typeof createStuckDetector>;
  /** Consulted on every call: it can change during the run */
  isTainted?: () => boolean;
}

export function createGate(
  options: GateOptions,
): NonNullable<RunOptions["beforeTool"]> {
  const { run, rules, approvals, stuck } = options;

  return async (call, tool): Promise<Verdict> => {
    const repeated = stuck?.check(call);
    if (repeated && !repeated.allow) return repeated;

    const tainted = options.isTainted?.() ?? false;
    const decision = decide(rules, call, { tainted });
    if (decision.action === "deny") {
      return { allow: false, why: decision.reason };
    }
    if (decision.action === "ask") {
      const answer = approvals.request(
        run,
        call,
        decision.reason,
      );
      if (answer.state === "pending")
        throw new Suspended(answer);
      if (answer.state === "rejected") {
        const note = answer.note
          ? `: ${answer.note}`
          : "";
        return {
          allow: false,
          why: `a person refused it${note}`,
        };
      }
    }
    if (!tool.readOnly) stuck?.changed();
    return { allow: true };
  };
}
