import { createHttpModel } from "./http";
import type { Model } from "./types";

type Env = Record<string, string | undefined>;

/**
 * MODEL        name of the model (required)
 * MODEL_URL    server, by default a local Ollama
 * MODEL_KEY    key, if the server asks for one
 */
export function modelFromEnv(
  env: Env = process.env,
): Model {
  const model = env.MODEL?.trim();
  if (!model)
    throw new Error("Set MODEL to the name of a model");
  const baseUrl =
    env.MODEL_URL ?? "http://localhost:11434";
  const { protocol, hostname } = new URL(baseUrl);
  const isLocal = ["localhost", "127.0.0.1"].includes(
    hostname,
  );
  if (protocol !== "https:" && !isLocal) {
    throw new Error(
      "A remote model needs an https address",
    );
  }
  return createHttpModel({
    baseUrl,
    model,
    apiKey: env.MODEL_KEY,
    cache: !isLocal, // local servers do not support it
  });
}
