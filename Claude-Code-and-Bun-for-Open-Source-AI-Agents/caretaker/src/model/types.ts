export interface TextBlock {
  type: "text";
  text: string;
}

/** The model asks us to use a tool */
export interface ToolUseBlock {
  type: "tool_use";
  id: string;
  name: string;
  input: unknown;
}

/** We answer with what happened */
export interface ToolResultBlock {
  type: "tool_result";
  tool_use_id: string;
  content: string;
  is_error?: boolean;
}

/** Reasoning of the model. We return it without touching it */
export interface ThinkingBlock {
  type: "thinking" | "redacted_thinking";
  [field: string]: unknown;
}

export type Block =
  | TextBlock
  | ToolUseBlock
  | ToolResultBlock
  | ThinkingBlock;

export interface Message {
  role: "user" | "assistant";
  content: Block[];
}

export interface ToolSpec {
  name: string;
  description: string;
  input_schema: object;
}

export interface ModelRequest {
  system: string;
  messages: Message[];
  tools?: ToolSpec[];
  maxTokens?: number;
}

export interface Usage {
  /** Tokens read at the normal price */
  input: number;
  output: number;
  /** Tokens read from the cache, and written to it */
  cacheRead: number;
  cacheWrite: number;
}

export interface ModelResponse {
  content: Block[];
  stopReason: string;
  usage: Usage;
}

export interface Model {
  name: string;
  complete(
    request: ModelRequest,
    signal?: AbortSignal,
  ): Promise<ModelResponse>;
}

export const NO_USAGE: Usage = {
  input: 0,
  output: 0,
  cacheRead: 0,
  cacheWrite: 0,
};

export function addUsage(a: Usage, b: Usage): Usage {
  return {
    input: a.input + b.input,
    output: a.output + b.output,
    cacheRead: a.cacheRead + b.cacheRead,
    cacheWrite: a.cacheWrite + b.cacheWrite,
  };
}

/** All the text of a response, without the other blocks */
export function textOf(content: Block[]): string {
  return content
    .flatMap((b) => (b.type === "text" ? [b.text] : []))
    .join("\n")
    .trim();
}
