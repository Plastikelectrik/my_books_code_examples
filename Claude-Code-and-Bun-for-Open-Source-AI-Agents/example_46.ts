import { runAgent } from "./caretaker/src/agent/loop";
import { outcomeTool } from "./caretaker/src/agent/outcome";
import { s } from "./caretaker/src/agent/schema";
import {
  fakeModel,
  say,
  use,
} from "./caretaker/src/model/fake";

const outcome = outcomeTool({
  name: "give_result",
  description:
    "Give the result of the triage. Call it once.",
  input: s.object({
    kind: s.oneOf("kind", [
      "bug",
      "question",
      "idea",
      "unclear",
    ]),
    question: s.optional(
      s.string("only if unclear: ONE question", 300),
    ),
  }),
  check: ({ kind, question }) =>
    kind === "unclear" && !question
      ? "if it is unclear, include a question"
      : null,
});

const model = fakeModel([
  use("give_result", { kind: "unclear" }),
  use("give_result", {
    kind: "unclear",
    question:
      "Which version do you use, and what does it say?",
  }),
  say("Done."),
]);
const result = await runAgent({
  model,
  system: "Triage the report.",
  tools: [outcome.tool],
  task: "Report: it does not work!!",
  onEvent: (e) =>
    e.type === "tool" && console.log(e.result),
});
console.log(result.status, outcome.value());
