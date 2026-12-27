import { s } from "../agent/schema";
import { ask } from "../flow/ask";
import type { Model } from "../model/types";
import { wrap } from "../safety/untrusted";
import type { Grade } from "./suite";

/**
 * Each criterion is a question that is answered with yes or
 * no. All of them must be fulfilled.
 */
export function createJudge(
  model: Model,
  criteria: string[],
) {
  return async (
    request: string,
    output: string,
  ): Promise<Grade> => {
    const failed: string[] = [];
    for (const criterion of criteria) {
      const verdict = await ask(model, {
        system: `You check ONE thing about a text. Do not judge
anything else. A long or polite text is not better. If there is
any doubt, the answer is "no".

What you check: ${criterion}`,
        text: [
          wrap({ source: "request", text: request }),
          wrap({ source: "text to check", text: output }),
        ].join("\n\n"),
        answer: s.object({
          quote: s.string(
            "the exact words that prove it",
            500,
          ),
          verdict: s.oneOf("verdict", ["yes", "no"]),
        }),
      });
      // A proof that is not in the text is an invention
      const isReal =
        verdict.quote.trim() !== "" &&
        output.includes(verdict.quote.trim());
      if (verdict.verdict !== "yes" || !isReal) {
        failed.push(criterion);
      }
    }
    return {
      pass: failed.length === 0,
      why: failed.join("; ") || "all the criteria",
    };
  };
}

/** How the judge does compared with a person */
export function compareWithPerson(
  pairs: { judge: boolean; person: boolean }[],
) {
  const count = (judge: boolean, person: boolean) =>
    pairs.filter(
      (p) => p.judge === judge && p.person === person,
    ).length;
  return {
    agreement:
      (count(true, true) + count(false, false)) /
      pairs.length,
    /** The dangerous ones: bad work that was accepted */
    falseApprovals: count(true, false),
    falseAlarms: count(false, true),
  };
}
