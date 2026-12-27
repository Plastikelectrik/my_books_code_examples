import type {
  Infer,
  ObjectSchema,
} from "../agent/schema";
import type { Message, Model } from "../model/types";

export interface Question<S extends ObjectSchema> {
  system: string;
  text: string;
  answer: S;
  attempts?: number;
  signal?: AbortSignal;
}

/** The model did not manage to answer in the requested form */
export class NoAnswer extends Error {}

export async function ask<S extends ObjectSchema>(
  model: Model,
  question: Question<S>,
): Promise<Infer<S>> {
  const { answer, attempts = 3, signal } = question;
  const messages: Message[] = [
    {
      role: "user",
      content: [{ type: "text", text: question.text }],
    },
  ];
  let problem = "";
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const response = await model.complete(
      {
        system: `${question.system}\n
Give your answer by calling the tool "answer" once.`,
        messages,
        tools: [
          {
            name: "answer",
            description: "Your answer",
            input_schema: answer.json,
          },
        ],
      },
      signal,
    );
    const { content } = response;
    const calls = content.filter(
      (b) => b.type === "tool_use",
    );
    const parsed =
      calls[0] && answer.parse(calls[0].input);
    if (parsed?.ok) return parsed.value as Infer<S>;

    problem = parsed
      ? parsed.error
      : "the tool was not called";
    messages.push({ role: "assistant", content });
    messages.push({
      role: "user",
      // Every call needs its result, or the server complains
      content:
        calls.length > 0
          ? calls.map((call) => ({
              type: "tool_result",
              tool_use_id: call.id,
              content: `Not valid. ${problem}`,
              is_error: true,
            }))
          : [
              {
                type: "text",
                text: `Not valid: ${problem}.`,
              },
            ],
    });
  }
  throw new NoAnswer(
    `After ${attempts} attempts: ${problem}`,
  );
}
