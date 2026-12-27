import { must, run } from "../../kit/run";
import type { Commit } from "./commits";

export interface Check {
  name: string;
  ok: boolean;
  detail: string;
}

export interface Context {
  cwd: string;
  commits: Commit[];
  now: Date;
}
export type Rule = (context: Context) => Promise<Check>;

/** Nothing pending in the folder */
export const clean: Rule = async ({ cwd }) => {
  const out = await must(
    ["git", "status", "--porcelain"],
    { cwd },
  );
  const n = out.split("\n").filter(Boolean).length;
  const detail = n
    ? `${n} files without saving`
    : "nothing pending";
  return { name: "Clean folder", ok: n === 0, detail };
};

/** The tests, here and now. Not "they passed this morning" */
export const tested: Rule = async ({ cwd }) => {
  const { code, err } = await run(["bun", "test"], {
    cwd,
    timeoutMs: 600_000,
  });
  const failed = err.match(/^\s*(\d+) fail/m)?.[1] ?? "?";
  const detail =
    code === 0 ? "they pass" : `${failed} fail`;
  return { name: "Tests", ok: code === 0, detail };
};

/** A change that breaks things says how to prepare for it */
export const migrations: Rule = async ({ commits }) => {
  const mute = commits.filter(
    (c) => c.breaking && c.body.length < 20,
  );
  const hashes = mute.map((c) => c.hash).join(", ");
  return {
    name: "Breaking changes explained",
    ok: mute.length === 0,
    detail: mute.length
      ? `no explanation in ${hashes}`
      : "fine",
  };
};

/** Nobody wants to spend the weekend here */
export const calendar: Rule = async ({ now }) => {
  const day = now.getUTCDay();
  const isLate = day === 5 && now.getUTCHours() >= 12;
  const ok = day !== 0 && day !== 6 && !isLate;
  const detail = ok
    ? "a working day"
    : "the weekend is too close";
  return { name: "Calendar", ok, detail };
};

export const CHECKS: Rule[] = [
  clean,
  tested,
  migrations,
  calendar,
];
