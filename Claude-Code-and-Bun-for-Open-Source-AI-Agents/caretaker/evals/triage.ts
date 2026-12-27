import {
  type Issue,
  KINDS,
  triage,
} from "../src/caretaker/triage";
import { report } from "../src/evals/report";
import { type Case, runSuite } from "../src/evals/suite";
import { withBudget } from "../src/model/budget";
import { modelFromEnv } from "../src/model/env";
import type { Model } from "../src/model/types";
import cases from "./triage.json";

type TriageCase = Case & {
  title: string;
  body: string;
  kind: string;
};

export function triageSuite(model: Model) {
  return {
    name: "triage",
    cases: cases as TriageCase[],
    run(input: TriageCase) {
      const { title, body } = input;
      const issue: Issue = {
        number: 1,
        author: "x",
        title,
        body,
      };
      return triage(model, issue);
    },
    grade(input: TriageCase, output: { kind: string }) {
      return {
        pass: output.kind === input.kind,
        why: `said ${output.kind}, was ${input.kind}`,
      };
    },
  };
}

export const kinds = KINDS;

if (import.meta.main) {
  const model = withBudget(modelFromEnv(), 500_000);
  const results = await runSuite(triageSuite(model));
  console.log(
    report(`triage with ${model.name}`, results),
  );
  const { input, output } = model.spent();
  console.log(`spent: ${input} + ${output} tokens`);
}
