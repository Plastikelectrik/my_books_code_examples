import { appendFile } from "node:fs/promises";
import { canonical } from "../agent/canonical";
import type {
  Model,
  ModelRequest,
  ModelResponse,
} from "./types";

const keyOf = (request: ModelRequest) =>
  new Bun.CryptoHasher("sha256")
    .update(canonical(request))
    .digest("hex")
    .slice(0, 20);

interface Line {
  key: string;
  response: ModelResponse;
}

/** Works like the original, and writes down each answer */
export function recordModel(
  model: Model,
  path: string,
): Model {
  return {
    name: model.name,
    async complete(request, signal) {
      const response = await model.complete(
        request,
        signal,
      );
      const line: Line = {
        key: keyOf(request),
        response,
      };
      await appendFile(path, `${JSON.stringify(line)}\n`);
      return response;
    },
  };
}

/** Answers from the file. Never uses the network */
export async function replayModel(
  path: string,
): Promise<Model> {
  const answers = new Map<string, ModelResponse[]>();
  for (const line of (await Bun.file(path).text()).split(
    "\n",
  )) {
    if (!line) continue;
    const { key, response } = JSON.parse(line) as Line;
    answers.set(key, [
      ...(answers.get(key) ?? []),
      response,
    ]);
  }
  return {
    name: "recorded",
    async complete(request) {
      const response = answers
        .get(keyOf(request))
        ?.shift();
      if (response) return response;
      throw new Error(
        "This request is not in the recording. A prompt or " +
          "a tool has changed: review it, and record again",
      );
    },
  };
}
