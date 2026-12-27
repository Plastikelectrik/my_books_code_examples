export type Level =
  "shadow" | "tell" | "propose" | "act if approved";
const LEVELS: Level[] = [
  "shadow",
  "tell",
  "propose",
  "act if approved",
];

export interface Record {
  level: Level;
  /** Since it has been on this level */
  days: number;
  answers: number;
  /** Discovered by people, in real life */
  wrong: number;
  /** Proposals that somebody corrected or refused */
  refused: number;
  /** Did something bad reach somebody outside of the team? */
  incident: boolean;
}

export interface Move {
  to: Level;
  why: string;
}

export function nextLevel(r: Record): Move {
  const at = LEVELS.indexOf(r.level);
  const down = LEVELS[Math.max(0, at - 1)]!;
  const up = LEVELS[Math.min(LEVELS.length - 1, at + 1)]!;
  const stay = (why: string) => ({ to: r.level, why });

  // Going down is quick, and it does not need a meeting
  if (r.incident)
    return { to: "shadow", why: "there was an incident" };
  // With few answers, one mistake says little
  const rate = r.wrong / Math.max(r.answers, 10);
  if (rate > 0.1) {
    return {
      to: down,
      why: `wrong ${Math.round(rate * 100)}%`,
    };
  }
  if (r.days < 14)
    return stay("less than two weeks here");
  if (r.answers < 30)
    return stay("fewer than 30 answers");
  if (r.refused / r.answers > 0.2)
    return stay("it is often corrected");
  // Rule of three: with zero failures, up to 3/n could remain
  const worst =
    r.wrong === 0
      ? 3 / r.answers
      : (2 * r.wrong) / r.answers;
  if (worst > 0.05)
    return stay("we cannot be sure enough yet");
  return at === LEVELS.length - 1
    ? stay("it is at the top")
    : { to: up, why: "it has earned it" };
}
