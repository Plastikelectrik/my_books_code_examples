import { ModelError } from "./http";
import type { Block, Message, Model } from "./types";

interface ChatCall {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
}
interface ChatMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string | null;
  tool_calls?: ChatCall[];
  tool_call_id?: string;
}

/** One message of ours can be several of theirs */
function translate({
  role,
  content,
}: Message): ChatMessage[] {
  const text = content
    .flatMap((b) => (b.type === "text" ? [b.text] : []))
    .join("\n");
  if (role === "assistant") {
    const calls = content.flatMap((b): ChatCall[] =>
      b.type === "tool_use"
        ? [
            {
              id: b.id,
              type: "function",
              function: {
                name: b.name,
                arguments: JSON.stringify(b.input),
              },
            },
          ]
        : [],
    );
    return [
      {
        role,
        content: text || null,
        ...(calls.length > 0 && { tool_calls: calls }),
      },
    ];
  }
  const results = content.flatMap((b): ChatMessage[] =>
    b.type === "tool_result"
      ? [
          {
            role: "tool",
            tool_call_id: b.tool_use_id,
            content: b.content,
          },
        ]
      : [],
  );
  return text
    ? [...results, { role, content: text }]
    : results;
}

function parseArguments(text: string): unknown {
  try {
    return JSON.parse(text || "{}");
  } catch {
    // Our schemas will refuse it, and explain it to the model
    return text;
  }
}

const REASONS: Record<string, string> = {
  stop: "end_turn",
  length: "max_tokens",
  tool_calls: "tool_use",
  content_filter: "refusal",
};

export function createChatModel(options: {
  baseUrl: string;
  model: string;
  apiKey?: string;
}): Model {
  const url = new URL(
    "/v1/chat/completions",
    options.baseUrl,
  );
  return {
    name: options.model,
    async complete(request, signal) {
      const { system, messages, tools = [] } = request;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${options.apiKey ?? "none"}`,
        },
        body: JSON.stringify({
          model: options.model,
          max_tokens: request.maxTokens ?? 4096,
          messages: [
            { role: "system", content: system },
            ...messages.flatMap(translate),
          ],
          ...(tools.length > 0 && {
            tools: tools.map((t) => ({
              type: "function",
              function: {
                name: t.name,
                description: t.description,
                parameters: t.input_schema,
              },
            })),
          }),
        }),
        signal,
      });
      if (!response.ok) {
        const text = (await response.text()).slice(
          0,
          300,
        );
        const { status } = response;
        const canRetry = status === 429 || status >= 500;
        throw new ModelError(text, status, canRetry);
      }
      const data = (await response.json()) as {
        choices: {
          message: ChatMessage;
          finish_reason: string;
        }[];
        usage?: {
          prompt_tokens: number;
          completion_tokens: number;
        };
      };
      const [choice] = data.choices;
      if (!choice)
        throw new ModelError("No answer", null, true);
      const { content: text, tool_calls = [] } =
        choice.message;
      const content: Block[] = [
        ...(text
          ? [{ type: "text" as const, text }]
          : []),
        ...tool_calls.map((call) => ({
          type: "tool_use" as const,
          id: call.id,
          name: call.function.name,
          input: parseArguments(call.function.arguments),
        })),
      ];
      const reason = REASONS[choice.finish_reason];
      return {
        content,
        // Some servers say "stop" although they ask for a tool
        stopReason:
          tool_calls.length > 0
            ? "tool_use"
            : (reason ?? choice.finish_reason),
        usage: {
          input: data.usage?.prompt_tokens ?? 0,
          output: data.usage?.completion_tokens ?? 0,
          cacheRead: 0,
          cacheWrite: 0,
        },
      };
    },
  };
}
