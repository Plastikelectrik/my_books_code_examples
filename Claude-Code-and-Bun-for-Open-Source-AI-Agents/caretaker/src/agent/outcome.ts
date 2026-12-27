import type { ToolUseBlock } from "../model/types";
import { type Infer, type ObjectSchema } from "./schema";
import { type Tool, defineTool } from "./tool";

/**
 * Collects the final answer as data. The model calls the tool
 * once, and the program reads the value when the run ends.
 */
export function outcomeTool<
  S extends ObjectSchema,
>(options: {
  name: string;
  description: string;
  input: S;
  /** Reasons for not accepting it yet */
  check?(value: Infer<S>): string | null;
}) {
  let value: Infer<S> | null = null;
  const tool: Tool = defineTool({
    name: options.name,
    description: options.description,
    input: options.input,
    run(input) {
      const problem = options.check?.(input);
      if (problem) return `Not accepted: ${problem}`;
      value = input;
      return "Recorded. Finish now with one short sentence.";
    },
  });
  return {
    tool,
    /** Null if the model finished without giving it */
    value: () => value,
    isCall: (call: ToolUseBlock) =>
      call.name === options.name,
  };
}
