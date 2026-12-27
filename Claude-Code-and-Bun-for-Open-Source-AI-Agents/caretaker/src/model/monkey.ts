import type { Random } from "./chaos";
import type { Block, Model, ToolSpec } from "./types";

/** Texts that have caused problems in many programs */
const NASTY = [
  "",
  "a.txt",
  "src/b.ts",
  "../../etc/passwd",
  "/etc/passwd",
  "../*",
  ".env",
  "src",
  "nothing.txt",
  "a\0b",
  "🙂\u202e",
  "$(rm -rf /)",
  "%2e%2e/",
  "x".repeat(5000),
  "[",
];

interface JsonSchema {
  type?: string;
  enum?: string[];
  minimum?: number;
  maximum?: number;
  items?: JsonSchema;
  properties?: Record<string, JsonSchema>;
  required?: string[];
}

function invent(
  schema: JsonSchema,
  random: Random,
): unknown {
  if (random.chance(0.05)) return null; // what was not agreed
  if (schema.enum) return random.pick(schema.enum);
  switch (schema.type) {
    case "string":
      return random.pick(NASTY);
    case "integer": {
      const { minimum = 0, maximum = 100 } = schema;
      return random.pick([
        minimum,
        maximum,
        minimum - 1,
        1.5,
        2,
      ]);
    }
    case "array":
      return Array.from(
        { length: random.pick([0, 1, 3]) },
        () => invent(schema.items ?? {}, random),
      );
    case "object": {
      const entries = Object.entries(
        schema.properties ?? {},
      )
        .filter(([name]) => {
          const isRequired =
            schema.required?.includes(name);
          return random.chance(isRequired ? 0.95 : 0.5);
        })
        .map(([name, s]) => [name, invent(s, random)]);
      return Object.fromEntries(entries);
    }
  }
  return "?";
}

export function monkeyModel(random: Random): Model {
  let id = 0;
  const press = (tools: ToolSpec[]): Block => {
    const tool = random.pick(tools);
    const name = random.chance(0.05)
      ? "no_such_tool"
      : tool.name;
    const input = invent(tool.input_schema, random);
    return {
      type: "tool_use",
      id: `m${++id}`,
      name,
      input,
    };
  };
  return {
    name: "monkey",
    async complete({ tools = [] }) {
      const usage = {
        input: 50,
        output: 5,
        cacheRead: 0,
        cacheWrite: 0,
      };
      if (tools.length === 0 || random.chance(0.05)) {
        const text = random.pick(["done", "", "🙂"]);
        const stopReason = random.pick([
          "end_turn",
          "max_tokens",
        ]);
        const content: Block[] = [{ type: "text", text }];
        return { content, stopReason, usage };
      }
      const count = random.pick([1, 1, 1, 2, 4]);
      const content = Array.from({ length: count }, () =>
        press(tools),
      );
      return { content, stopReason: "tool_use", usage };
    },
  };
}
