import type { NewMonitor } from "./db/store";

export type Validated =
  | { ok: true; value: NewMonitor }
  | { ok: false; error: string };

const fail = (error: string): Validated => ({
  ok: false,
  error,
});

export function validateMonitor(
  input: unknown,
): Validated {
  if (typeof input !== "object" || input === null) {
    return fail("The body must be a JSON object");
  }
  const {
    name,
    url,
    intervalSec = 60,
  } = input as {
    [key: string]: unknown;
  };

  if (typeof name !== "string" || !name.trim()) {
    return fail("name: must be a non-empty text");
  }
  if (name.trim().length > 80) {
    return fail("name: must have at most 80 characters");
  }
  if (typeof url !== "string" || !URL.canParse(url)) {
    return fail("url: must be a complete address");
  }
  const parsed = new URL(url);
  if (!["http:", "https:"].includes(parsed.protocol)) {
    return fail("url: must use http or https");
  }
  if (parsed.username || parsed.password) {
    return fail("url: must not contain credentials");
  }
  if (
    typeof intervalSec !== "number" ||
    !Number.isInteger(intervalSec) ||
    intervalSec < 30 ||
    intervalSec > 3600
  ) {
    return fail("intervalSec: must be from 30 to 3600");
  }

  parsed.hash = ""; // never sent to the server
  return {
    ok: true,
    value: {
      name: name.trim(),
      url: parsed.href,
      intervalSec,
    },
  };
}
