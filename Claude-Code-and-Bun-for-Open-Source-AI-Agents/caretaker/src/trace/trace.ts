import { canonical } from "../agent/canonical";
import type { Tool } from "../agent/tool";
import type {
  Block,
  Message,
  Model,
  Usage,
} from "../model/types";

export type TraceEvent = { at: number; ms: number } & (
  | { type: "start"; name: string; version: string }
  | {
      type: "model";
      turn: number;
      model: string;
      /** Only if it is different from the previous one */
      system?: string;
      tools?: string[];
      /** Messages that continue, and those that are added */
      keep: number;
      add: Message[];
      content: Block[];
      stopReason: string;
      usage: Usage;
    }
  | {
      type: "tool";
      name: string;
      input: unknown;
      result: string;
      ok: boolean;
    }
  | { type: "error"; where: string; message: string }
  | { type: "end"; status: string; text: string }
);

// Omit each variant, and not the union as a whole
type Without<T> = T extends unknown
  ? Omit<T, "at" | "ms">
  : never;
type NewEvent = Without<TraceEvent>;

export interface TraceOptions {
  write(line: string): void;
  now?: () => number;
  /** Values that must never reach the disk */
  secrets?: string[];
}

export function createTrace(options: TraceOptions) {
  const { write, now = Date.now, secrets = [] } = options;
  let previous: Message[] = [];
  let system = "";
  let turn = 0;

  function save(event: NewEvent, started = now()) {
    const at = now();
    let line = JSON.stringify({
      at,
      ms: at - started,
      ...event,
    });
    for (const secret of secrets) {
      if (secret.length < 6) continue;
      // As it appears inside of a JSON text
      const written = JSON.stringify(secret).slice(1, -1);
      line = line.replaceAll(written, "[secret]");
    }
    write(line);
  }

  return {
    save,

    model(model: Model): Model {
      return {
        name: model.name,
        async complete(request, signal) {
          const started = now();
          const { messages } = request;
          let keep = 0;
          while (
            keep <
              Math.min(
                messages.length,
                previous.length,
              ) &&
            canonical(messages[keep]) ===
              canonical(previous[keep])
          ) {
            keep++;
          }
          try {
            const response = await model.complete(
              request,
              signal,
            );
            const isNew = request.system !== system;
            save(
              {
                type: "model",
                turn: ++turn,
                model: model.name,
                ...(isNew && {
                  system: request.system,
                  tools: request.tools?.map(
                    (t) => t.name,
                  ),
                }),
                keep,
                add: messages.slice(keep),
                ...response,
              },
              started,
            );
            previous = structuredClone(messages);
            system = request.system;
            return response;
          } catch (error) {
            const { message } = error as Error;
            save(
              { type: "error", where: "model", message },
              started,
            );
            throw error;
          }
        },
      };
    },

    tools(tools: Tool[]): Tool[] {
      return tools.map((tool) => ({
        ...tool,
        async run(input, context) {
          const started = now();
          const { name } = tool.spec;
          const done = (result: string, ok: boolean) =>
            save(
              { type: "tool", name, input, result, ok },
              started,
            );
          try {
            const result = await tool.run(input, context);
            done(result, true);
            return result;
          } catch (error) {
            done(String((error as Error).message), false);
            throw error;
          }
        },
      }));
    },
  };
}
export type Trace = ReturnType<typeof createTrace>;
