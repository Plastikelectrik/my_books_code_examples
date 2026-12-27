import type { Tool } from "../agent/tool";
import { ToolError } from "../agent/tool";
import type { Model } from "../model/types";
import type { Journal } from "./journal";

/** Each call to the model happens only once */
export function durableModel(
  model: Model,
  journal: Journal,
): Model {
  let turn = 0;
  return {
    name: model.name,
    complete(request, signal) {
      const key = `model:${++turn}`;
      return journal.step(key, request, () =>
        model.complete(request, signal),
      );
    },
  };
}

type Saved =
  | { ok: true; text: string }
  | { ok: false; error: string };

export interface DurableOptions {
  /**
   * Tools that only change the working copy. They are not
   * recorded: they are repeated, to rebuild the copy.
   */
  repeat?: string[];
  /** Tools that cannot be executed twice */
  once?: string[];
}

export function durableTools(
  tools: Tool[],
  journal: Journal,
  options: DurableOptions = {},
): Tool[] {
  const { repeat = [], once = [] } = options;
  const seen = new Map<string, number>();

  return tools.map((tool) => {
    const { name } = tool.spec;
    if (repeat.includes(name)) return tool;
    return {
      ...tool,
      async run(input, context) {
        const count = (seen.get(name) ?? 0) + 1;
        seen.set(name, count);
        const saved = await journal.step<Saved>(
          `tool:${name}:${count}`,
          input,
          async () => {
            try {
              const text = await tool.run(input, context);
              return { ok: true, text };
            } catch (error) {
              // The errors for the model are also results
              if (!(error instanceof ToolError))
                throw error;
              return { ok: false, error: error.message };
            }
          },
          !once.includes(name),
        );
        if (saved.ok) return saved.text;
        throw new ToolError(saved.error);
      },
    };
  });
}
