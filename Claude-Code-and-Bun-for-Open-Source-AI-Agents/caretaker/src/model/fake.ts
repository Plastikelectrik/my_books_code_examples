import type {
  Block,
  Model,
  ModelRequest,
  ModelResponse,
} from "./types";

export type Step =
  | Partial<ModelResponse>
  | ((request: ModelRequest) => Partial<ModelResponse>);

let nextId = 1;

/** The model says something, and finishes */
export const say = (
  text: string,
): Partial<ModelResponse> => ({
  content: [{ type: "text", text }],
  stopReason: "end_turn",
});

/** The model asks for one tool */
export const use = (name: string, input: unknown = {}) =>
  useAll([name, input]);

/** The model asks for several tools at the same time */
export const useAll = (
  ...calls: [name: string, input: unknown][]
): Partial<ModelResponse> => ({
  content: calls.map(([name, input]): Block => ({
    type: "tool_use",
    id: `call_${nextId++}`,
    name,
    input,
  })),
  stopReason: "tool_use",
});

export interface FakeModel extends Model {
  /** Everything that it has been asked */
  requests: ModelRequest[];
}

export function fakeModel(steps: Step[]): FakeModel {
  const requests: ModelRequest[] = [];
  let at = 0;
  return {
    name: "simulated",
    requests,
    async complete(request, signal) {
      signal?.throwIfAborted();
      // A copy: the caller will continue to change the list
      requests.push(structuredClone(request));
      const step = steps[at++];
      if (!step) {
        throw new Error(
          `The script had only ${at - 1} steps`,
        );
      }
      const answer =
        typeof step === "function" ? step(request) : step;
      return {
        content: [],
        stopReason: "end_turn",
        usage: {
          input: 100,
          output: 10,
          cacheRead: 0,
          cacheWrite: 0,
        },
        ...answer,
      };
    },
  };
}

/** The results that the model has just received, as text */
export function lastResults(
  request: ModelRequest,
): string {
  return (request.messages.at(-1)?.content ?? [])
    .flatMap((b) =>
      b.type === "tool_result" ? [b.content] : [],
    )
    .join("\n");
}
