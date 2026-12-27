import type { Model } from "./caretaker/src/model/types";

const ANSWER = {
  name: "classify",
  description: "Give the classification of the report",
  input_schema: {
    type: "object",
    required: ["kind", "confidence"],
    properties: {
      kind: { enum: ["bug", "question", "idea"] },
      confidence: { enum: ["high", "low"] },
    },
  },
};
const KINDS = ["bug", "question", "idea"];

async function classify(model: Model, report: string) {
  const { content } = await model.complete({
    system:
      "Classify the report. Use the tool classify once.",
    messages: [
      {
        role: "user",
        content: [{ type: "text", text: report }],
      },
    ],
    tools: [ANSWER],
  });
  const call = content.find((b) => b.type === "tool_use");
  const input = call?.input as
    { kind?: unknown } | undefined;
  // The schema is a request to the model, not a guarantee
  if (!KINDS.includes(String(input?.kind))) return null;
  return input;
}

const pretend = (input: unknown): Model => ({
  name: "simulated",
  complete: async () => ({
    content: [
      {
        type: "tool_use",
        id: "1",
        name: "classify",
        input,
      },
    ],
    stopReason: "tool_use",
    usage: {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheWrite: 0,
    },
  }),
});

const good = pretend({ kind: "bug", confidence: "high" });
const invented = pretend({ kind: "catastrophe" });
console.log(await classify(good, "It crashes"));
console.log(await classify(invented, "It crashes"));
