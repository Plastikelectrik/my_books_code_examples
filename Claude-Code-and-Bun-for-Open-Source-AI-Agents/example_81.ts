import { runAgent } from "./caretaker/src/agent/loop";
import { delegateTool } from "./caretaker/src/flow/delegate";
import {
  type Step,
  fakeModel,
  lastResults,
  say,
  use,
  useAll,
} from "./caretaker/src/model/fake";

const lead: Step[] = [
  useAll(
    [
      "delegate",
      { worker: "reader", brief: "Look at import" },
    ],
    [
      "delegate",
      { worker: "reader", brief: brief("src/import") },
    ],
    [
      "delegate",
      { worker: "reader", brief: brief("src/api") },
    ],
  ),
  (request) => {
    console.log(lastResults(request));
    return say("One place: src/import/csv.ts:40");
  },
];
function brief(where: string) {
  return `Find dates from users that are used without
validation, because one caused #812. Look only at ${where}.`;
}

const model = fakeModel(
  Array(6).fill(
    (request: Parameters<typeof lastResults>[0]) => {
      if (request.system === "lead") {
        const step = lead.shift()!;
        return typeof step === "function"
          ? step(request)
          : step;
      }
      // A worker: first it reports, and then says goodbye
      if (request.messages.length > 1) return say("Done");
      const task = JSON.stringify(request.messages);
      return task.includes("src/import")
        ? use("report", {
            answer:
              "One date is used without validation.",
            evidence: ["src/import/csv.ts:40"],
            gaps: ["src/import/old was too large"],
          })
        : use("report", {
            answer: "All the dates are validated.",
            evidence: ["src/api/dates.ts:8"],
            gaps: [],
          });
    },
  ),
);

const reader = {
  purpose: "reads",
  system: "",
  tools: () => [],
};
const result = await runAgent({
  model,
  system: "lead",
  tools: [delegateTool({ model, workers: { reader } })],
  task: "Where do we trust the dates of the users?",
});
console.log(`---\n${result.text}`);
console.log(model.requests.length, "calls to the model");
