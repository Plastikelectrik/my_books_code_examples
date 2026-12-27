import { modelFromEnv } from "../src/model/env";
import { type Model, textOf } from "../src/model/types";

/** True if the model remembers the beginning of a long text */
export async function remembers(
  model: Model,
  tokens: number,
): Promise<boolean> {
  const word = `zebra-${tokens}`;
  // A line like this one is about 10 tokens
  const filler = Array.from(
    { length: Math.floor(tokens / 10) },
    (_, i) => `${i}: nothing happens on this line`,
  ).join("\n");
  const text = `The password is ${word}.\n${filler}
What is the password? Answer only the password.`;
  const { content } = await model.complete({
    system: "Answer briefly.",
    messages: [
      { role: "user", content: [{ type: "text", text }] },
    ],
    maxTokens: 2000,
  });
  return textOf(content).includes(word);
}

if (import.meta.main) {
  const model = modelFromEnv();
  for (const tokens of [
    2_000, 8_000, 16_000, 32_000, 64_000,
  ]) {
    const isFine = await remembers(model, tokens);
    console.log(
      tokens,
      isFine ? "remembers" : "HAS FORGOTTEN",
    );
    if (!isFine) break;
  }
}
