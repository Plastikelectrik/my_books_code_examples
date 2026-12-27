import { report } from "./caretaker/src/evals/report";
import { runSuite } from "./caretaker/src/evals/suite";
import cases from "./caretaker/evals/triage.json";
import { triageSuite } from "./caretaker/evals/triage";
import { createRandom } from "./caretaker/src/model/chaos";
import { use } from "./caretaker/src/model/fake";
import type { Model } from "./caretaker/src/model/types";

/** Right 80% of the time, but blind for security */
const random = createRandom(7);
const student: Model = {
  name: "a student",
  async complete({ messages }) {
    const text = JSON.stringify(messages);
    const { kind } = cases.find((c) =>
      text.includes(JSON.stringify(c.body).slice(1, -1)),
    )!;
    const isLucky =
      random.chance(0.8) && kind !== "security";
    const answer = isLucky ? kind : "unclear";
    return {
      ...use("answer", { kind: answer, missing: [] }),
      stopReason: "tool_use",
      content: use("answer", {
        kind: answer,
        missing: [],
      }).content!,
      usage: {
        input: 1,
        output: 1,
        cacheRead: 0,
        cacheWrite: 0,
      },
    };
  },
};
const results = await runSuite(triageSuite(student), {
  atOnce: 1,
});
console.log(report("triage", results));
