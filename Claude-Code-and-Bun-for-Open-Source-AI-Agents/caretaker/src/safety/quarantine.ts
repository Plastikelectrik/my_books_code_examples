import type {
  Infer,
  ObjectSchema,
} from "../agent/schema";
import type { Model } from "../model/types";
import { RULES, type Untrusted, wrap } from "./untrusted";

/**
 * Extracts values from a text without trusting it. The model
 * has no tools, except for the one that carries the answer.
 * Returns null if the answer does not respect the schema.
 */
export async function extract<S extends ObjectSchema>(
  model: Model,
  untrusted: Untrusted,
  question: string,
  schema: S,
  signal?: AbortSignal,
): Promise<Infer<S> | null> {
  const response = await model.complete(
    {
      system: `${question}\n\n${RULES}\n\nAnswer by calling the
tool "answer" once.`,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: wrap(untrusted) },
          ],
        },
      ],
      tools: [
        {
          name: "answer",
          description: "The values that were asked for",
          input_schema: schema.json,
        },
      ],
      maxTokens: 500,
    },
    signal,
  );
  const call = response.content.find(
    (b) => b.type === "tool_use",
  );
  if (response.stopReason !== "tool_use" || !call)
    return null;
  const parsed = schema.parse(call.input);
  return parsed.ok ? (parsed.value as Infer<S>) : null;
}
