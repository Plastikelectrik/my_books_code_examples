import { must } from "../../kit/run";

export interface Commit {
  hash: string;
  type: string;
  scope: string | null;
  title: string;
  body: string;
  breaking: boolean;
}

const HEAD = /^(\w+)(?:\(([^)]+)\))?(!)?:\s*(.+)$/;

export function readCommit(
  hash: string,
  message: string,
): Commit {
  const [first = "", ...rest] = message
    .trim()
    .split("\n");
  const body = rest.join("\n").trim();
  const [, type, scope, mark, title] =
    first.match(HEAD) ?? [];
  return {
    hash,
    type: type?.toLowerCase() ?? "other",
    scope: scope ?? null,
    title: title ?? first,
    body,
    breaking:
      Boolean(mark) || /^BREAKING[ -]CHANGE:/m.test(body),
  };
}

export async function commitsSince(
  cwd: string,
  tag: string | null,
): Promise<Commit[]> {
  const range = tag ? [`${tag}..HEAD`] : ["HEAD"];
  // Separators that nobody writes in a message
  const format = "--format=%h%x1f%B%x1e";
  const out = await must(
    ["git", "log", "--no-merges", format, ...range],
    { cwd },
  );
  return out
    .split("\x1e")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [hash, message] = entry.split("\x1f");
      return readCommit(hash!, message!);
    });
}

export async function lastTag(
  cwd: string,
): Promise<string | null> {
  const out = await must(
    ["git", "tag", "--list", "v*", "--merged", "HEAD"],
    { cwd },
  );
  const tags = out
    .split("\n")
    .filter((t) => /^v\d+\.\d+\.\d+$/.test(t));
  const sorted = tags.sort((a, b) =>
    Bun.semver.order(a.slice(1), b.slice(1)),
  );
  return sorted.at(-1) ?? null;
}

/** Null if there is nothing that a user would notice */
export function nextVersion(
  last: string | null,
  commits: Commit[],
): string | null {
  const [major, minor, patch] = (last ?? "v0.0.0")
    .slice(1)
    .split(".")
    .map(Number) as [number, number, number];
  if (commits.some((c) => c.breaking)) {
    // Before 1.0, breaking is allowed in the second number
    return major === 0
      ? `0.${minor + 1}.0`
      : `${major + 1}.0.0`;
  }
  if (commits.some((c) => c.type === "feat")) {
    return `${major}.${minor + 1}.0`;
  }
  return commits.some((c) =>
    ["fix", "perf"].includes(c.type),
  )
    ? `${major}.${minor}.${patch + 1}`
    : null;
}

/** Those that the notes cannot omit */
export const mustAppear = (c: Commit) =>
  c.breaking || ["feat", "fix", "perf"].includes(c.type);
