export type Decision = "open" | "close" | "wait";

/** One failure may be a hiccup. Two in a row are an outage */
export const FAILURES_TO_OPEN = 2;

/** outcomes: true if the check succeeded, newest first */
export function decide(
  outcomes: boolean[],
  isOpen: boolean,
): Decision {
  if (outcomes.length === 0) return "wait";
  if (isOpen) return outcomes[0] ? "close" : "wait";

  const recent = outcomes.slice(0, FAILURES_TO_OPEN);
  const isDown =
    recent.length === FAILURES_TO_OPEN &&
    recent.every((ok) => !ok);
  return isDown ? "open" : "wait";
}
