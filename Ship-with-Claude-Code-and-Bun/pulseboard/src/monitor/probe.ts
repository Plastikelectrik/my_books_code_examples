import type { CheckResult } from "../types";

export type Probe = (url: string) => Promise<CheckResult>;

/** Turns a network error into words for a person */
function explain(
  error: unknown,
  timeoutMs: number,
): string {
  if (!(error instanceof Error)) return "Unknown error";
  if (error.name === "TimeoutError") {
    return `No answer in ${timeoutMs / 1000} seconds`;
  }
  const code = (error as { code?: string }).code;
  if (code === "ECONNREFUSED")
    return "Connection refused";
  if (code === "ENOTFOUND") return "Unknown host name";
  return "Could not connect";
}

export function createProbe(timeoutMs = 5000): Probe {
  return async (url) => {
    const start = performance.now();
    const elapsed = () => performance.now() - start;
    try {
      const res = await fetch(url, {
        // A redirect is an answer: we do not follow it
        redirect: "manual",
        signal: AbortSignal.timeout(timeoutMs),
        headers: { "User-Agent": "Pulseboard/1.0" },
      });
      await res.body?.cancel(); // the content is not needed
      const ok = res.status >= 200 && res.status < 400;
      return {
        ok,
        statusCode: res.status,
        latencyMs: elapsed(),
        reason: ok ? null : `HTTP ${res.status}`,
      };
    } catch (error) {
      return {
        ok: false,
        statusCode: null,
        latencyMs: elapsed(),
        reason: explain(error, timeoutMs),
      };
    }
  };
}
