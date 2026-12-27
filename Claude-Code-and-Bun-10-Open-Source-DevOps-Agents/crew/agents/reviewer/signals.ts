import type { Change } from "./diff";

export interface Signal {
  points: number;
  why: string;
  path?: string;
}

interface Rule {
  points: number;
  why: string;
  path?: RegExp;
  /** Something in the lines that were added */
  text?: RegExp;
}

/** This list is yours. Write in it what has hurt you */
export const RULES: Rule[] = [
  {
    points: 4,
    why: "changes the structure of the database",
    path: /migrations?\/.*\.sql$/,
  },
  {
    points: 4,
    why: "drops or rewrites data",
    path: /\.sql$/,
    text: /\b(drop|truncate|delete from|alter .* type)\b/i,
  },
  {
    points: 3,
    why: "touches identity or permissions",
    path: /(auth|login|session|permission|role)/i,
  },
  {
    points: 3,
    why: "changes how the project is built or deployed",
    path: /^(\.github|deploy|infra)\/|Dockerfile$/,
  },
  {
    points: 2,
    why: "adds or updates dependencies",
    path: /bun\.lock$/,
  },
  {
    points: 3,
    why: "hides an error",
    text: /catch\s*(\([^)]*\))?\s*\{\s*\}/,
  },
  {
    points: 3,
    why: "turns off a check",
    text: /\b(eslint-disable|ts-ignore|test\.skip)\b/,
  },
];
const IS_TEST = /\.test\.|(^|\/)tests?\//;
const IS_CODE = /\.(ts|tsx|js|py|go|rs|java|rb)$/;

export function signals(changes: Change[]): Signal[] {
  const found: Signal[] = [];
  for (const { path, lines } of changes) {
    const added = lines.filter((l) => l.kind === "+");
    for (const {
      points,
      why,
      path: where,
      text,
    } of RULES) {
      if (where && !where.test(path)) continue;
      if (text && !added.some((l) => text.test(l.text)))
        continue;
      found.push({ points, why, path });
    }
  }
  const code = changes.filter(
    (c) => IS_CODE.test(c.path) && !IS_TEST.test(c.path),
  );
  const size = code.reduce(
    (n, c) => n + c.added + c.removed,
    0,
  );
  if (size > 400) {
    found.push({
      points: 3,
      why: `${size} lines are too many to review`,
    });
  }
  if (
    size > 20 &&
    !changes.some((c) => IS_TEST.test(c.path))
  ) {
    found.push({
      points: 2,
      why: "there is new code, and no test",
    });
  }
  return found;
}

export type Risk = "low" | "medium" | "high";

export function risk(found: Signal[]): Risk {
  const points = found.reduce(
    (sum, s) => sum + s.points,
    0,
  );
  return points >= 6
    ? "high"
    : points >= 3
      ? "medium"
      : "low";
}
