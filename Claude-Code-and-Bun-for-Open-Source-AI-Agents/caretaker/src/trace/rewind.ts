import type {
  Message,
  Model,
  ModelRequest,
  ModelResponse,
} from "../model/types";
import type { TraceEvent } from "./trace";

/** What the model had in front of it at that turn */
export function requestAt(
  events: TraceEvent[],
  turn: number,
): Pick<ModelRequest, "system" | "messages"> {
  let system = "";
  let messages: Message[] = [];
  for (const event of events) {
    if (event.type !== "model") continue;
    system = event.system ?? system;
    messages = [
      ...messages.slice(0, event.keep),
      ...event.add,
    ];
    if (event.turn === turn) return { system, messages };
  }
  throw new Error(
    `There is no turn ${turn} in this trace`,
  );
}

/** Asks the same question again, several times */
export async function again(
  model: Model,
  request: ModelRequest,
  times = 5,
): Promise<ModelResponse[]> {
  const answers: ModelResponse[] = [];
  for (let i = 0; i < times; i++) {
    answers.push(await model.complete(request));
  }
  return answers;
}
