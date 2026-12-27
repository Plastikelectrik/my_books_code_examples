import cases from "./caretaker/evals/triage.json";
import { KINDS } from "./caretaker/src/caretaker/triage";
import { percent } from "./caretaker/src/evals/stats";

for (const kind of KINDS) {
  const right = cases.filter(
    (c) => c.kind === kind,
  ).length;
  const rate = percent(right / cases.length);
  console.log(`always "${kind}":`.padEnd(20), rate);
}
