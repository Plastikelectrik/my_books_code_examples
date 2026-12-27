import { mkdtemp, rm } from "node:fs/promises";
import type { Outcome } from "../../kit/cli";
import type { Engine } from "../../kit/engine";
import { must } from "../../kit/run";
import { readDiff } from "../reviewer/diff";
import { type Runner, bunRunner } from "./runs";
import { type Flaky, needed, study } from "./study";

const ROLE = `You repair flaky tests. You work in a copy of the
project, and you can run "bun test" with --randomize --seed=N.

- Find the cause, and correct it. If the cause is a bug in the
  code and not in the test, correct the code.
- Tests must not share state. Create it in each test, or clean
  it in beforeEach.
- For time, inject a clock. For waiting, wait for the event.
- Do not skip, retry, or delete tests, and do not make checks
  weaker. Do not add delays or longer limits of time.`;

const SHAPE = {
  type: "object",
  fields: {
    fixed: { type: "boolean" },
    cause: {
      type: "string",
      about: "one or two sentences",
    },
  },
} as const;

/** Ways of hiding the problem, in the lines that were added */
const TRICKS: [RegExp, string][] = [
  [/\.(skip|todo|failing|only)\b/, "it turns off tests"],
  [
    /\bretry\s*:|--retry|--rerun/,
    "it repeats until it works",
  ],
  [/\b(sleep|setTimeout)\s*\(/, "it adds a delay"],
  [/\btimeout\s*:/, "it extends the limit of time"],
];

export function tricks(diff: string): string[] {
  const added = readDiff(diff).flatMap((c) =>
    c.lines
      .filter((l) => l.kind === "+")
      .map((l) => l.text),
  );
  return TRICKS.filter(([sign]) =>
    added.some((t) => sign.test(t)),
  ).map(([, why]) => why);
}

export interface Verdict {
  ok: boolean;
  why: string;
}

/** It does not ask how the repair was done */
export async function judge(
  target: Flaky,
  diff: string,
  before: number,
  runner: Runner,
): Promise<Verdict> {
  const no = (why: string) => ({ ok: false, why });
  if (!diff.trim()) return no("nothing was changed");
  const [trick] = tricks(diff);
  if (trick) return no(trick);

  // First, the order that failed. Then, enough other ones
  const times = needed(target.rate);
  const seeds = [target.seed];
  for (let i = 0; i < times; i++) seeds.push(1000 + i);
  for (const seed of seeds) {
    const { results, assertions } = await runner(seed);
    const it = results.find((r) => r.id === target.id);
    if (!it) return no("the test has disappeared");
    if (assertions < before)
      return no("it checks less than before");
    const bad = results.find((r) => !r.ok);
    if (bad)
      return no(
        `"${bad.id}" fails with the seed ${seed}`,
      );
  }
  return {
    ok: true,
    why: `it passed ${seeds.length} times in a row`,
  };
}

export async function hunt(
  engine: Engine,
  repository: string,
  times = 60,
): Promise<Outcome> {
  const folder = await mkdtemp("/tmp/hunt-");
  const copy = `${folder}/copy`;
  const git = (...args: string[]) =>
    must(["git", ...args], { cwd: copy });
  try {
    await must(["git", "clone", "-q", repository, copy]);
    const runner = bunRunner(copy);
    const { flaky, broken, runs } = await study(
      runner,
      times,
    );
    if (broken.length > 0) {
      const list = broken.join("\n");
      const text = `Always failing, so not flaky:\n${list}`;
      return { ok: false, text };
    }
    const [target] = flaky;
    if (!target) {
      return {
        ok: true,
        text: `Nothing flaky in ${times} runs.`,
      };
    }

    const { value } = await engine.ask({
      role: ROLE,
      task: `This test is flaky: ${target.id}
It fails ${Math.round(target.rate * 100)}% of the time.
It depends on: ${target.family}.
Suspicious tests: ${target.culprits.join(", ") || "none"}.
It fails with: bun test --randomize --seed=${target.seed}
Message:\n${target.message}`,
      shape: SHAPE,
      cwd: copy,
      tools: ["Read", "Grep", "Edit", "Bash(bun test *)"],
      turns: 30,
      usd: 2,
    });

    await git("add", "-A");
    const diff = await git(
      "diff",
      "--cached",
      "--no-ext-diff",
    );
    const before = Math.min(
      ...runs.map((r) => r.assertions),
    );
    const verdict = await judge(
      target,
      diff,
      before,
      runner,
    );
    const rate = Math.round(target.rate * 100);
    const text = [
      `## ${target.id}`,
      `It failed ${rate}% of the time (${target.family}).`,
      `**Cause:** ${value.cause}`,
      verdict.ok
        ? `**Repaired:** ${verdict.why}.`
        : `**Not repaired:** ${verdict.why}.`,
      ...(verdict.ok
        ? [`\`\`\`diff\n${diff.trim()}\n\`\`\``]
        : []),
    ].join("\n\n");
    return {
      ok: false,
      text,
      data: { target, verdict, diff },
    };
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}
