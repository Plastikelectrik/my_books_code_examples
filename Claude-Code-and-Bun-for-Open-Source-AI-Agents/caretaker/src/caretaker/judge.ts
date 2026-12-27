import { $ } from "bun";
import type { Proof } from "../agent/verified";
import { runTests } from "../tools/run";
import { type Caretaker, openCopy } from "./kit";
import type { Evidence } from "./reproduce";

/** What decides which code runs, or whether it is right */
const NAMES = [
  "\\.[^/]+", // .github, .env, and any other hidden one
  "package\\.json",
  "bun\\.lock",
  "bunfig\\.toml",
  "tests?",
  "LICENSE",
  "[^/]*\\.test\\.[^/]*",
];
export const PROTECTED = new RegExp(
  `(^|/)(${NAMES.join("|")})(/|$)`,
);

const MAX_FILES = 8;
const MAX_LINES = 300;

export async function judge(
  app: Caretaker,
  evidence: Evidence,
  diff: string,
  signal?: AbortSignal,
): Promise<Proof> {
  const no = (why: string): Proof => ({ ok: false, why });
  if (diff.trim() === "")
    return no("Nothing was changed");

  const copy = await openCopy(app);
  const { space } = copy;
  try {
    // 1. What was touched, according to Git
    const patch = new Response(diff);
    const applied =
      await $`git apply --index - < ${patch}`
        .cwd(space.root)
        .quiet()
        .nothrow();
    if (applied.exitCode !== 0)
      return no("The change is not valid");
    const numbers =
      await $`git diff --cached --numstat --no-renames`
        .cwd(space.root)
        .text();
    const files = numbers.trim().split("\n");
    if (files.length > MAX_FILES) {
      return no(
        `It changes ${files.length} files. Too many`,
      );
    }
    let lines = 0;
    for (const row of files) {
      const [added, removed, path] = row.split("\t");
      lines += Number(added) + Number(removed);
      if (PROTECTED.test(path!)) {
        return no(
          `${path}: only a person can change this`,
        );
      }
    }
    // NaN also: it is a binary file
    if (!(lines <= MAX_LINES))
      return no("The change is too large");

    // 2. The test is ours, and not the one of the agent's copy
    await Bun.write(
      `${space.root}/${evidence.file}`,
      evidence.content,
    );
    const mine = await runTests(
      space,
      evidence.file,
      signal,
    );
    if (!mine.passed) {
      return no(`The bug is still there:\n${mine.text}`);
    }

    // 3. And nothing else was broken
    const all = await runTests(space, undefined, signal);
    if (!all.passed)
      return no(`Another test fails:\n${all.text}`);
    return { ok: true };
  } finally {
    await copy.remove();
  }
}
