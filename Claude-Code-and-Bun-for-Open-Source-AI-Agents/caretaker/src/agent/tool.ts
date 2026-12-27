import type { ToolSpec } from "../model/types";
import type { Infer, ObjectSchema } from "./schema";

export interface ToolContext {
  /** Cancelled when the run must stop */
  signal: AbortSignal;
}

export interface Tool {
  spec: ToolSpec;
  /** It changes nothing: it can run next to others */
  readOnly: boolean;
  /** Validates the input and executes. Returns text */
  run(
    input: unknown,
    context: ToolContext,
  ): Promise<string>;
}

/** An error whose message is meant for the model */
export class ToolError extends Error {}

export function defineTool<
  S extends ObjectSchema,
>(options: {
  name: string;
  description: string;
  input: S;
  readOnly?: boolean;
  run(
    input: Infer<S>,
    context: ToolContext,
  ): Promise<string> | string;
}): Tool {
  return {
    spec: {
      name: options.name,
      description: options.description,
      input_schema: options.input.json,
    },
    readOnly: options.readOnly ?? false,
    async run(raw, context) {
      const parsed = options.input.parse(raw);
      if (!parsed.ok) throw new ToolError(parsed.error);
      return options.run(
        parsed.value as Infer<S>,
        context,
      );
    },
  };
}
