import { $ } from "bun";
import { mkdtemp } from "node:fs/promises";

/** What is broken, file, text, and replacement */
const MUTANTS: [string, string, string, string][] = [
  [
    "what no rule mentions is allowed",
    "src/safety/policy.ts",
    'action: "ask", reason: "no rule',
    'action: "allow", reason: "no rule',
  ],
  [
    "a decision can be changed",
    "src/safety/approvals.ts",
    "WHERE id = ? AND state = 'pending'",
    "WHERE id = ?",
  ],
  [
    "the sandbox has a network",
    "src/safety/sandbox.ts",
    '"--unshare-all",',
    '"--unshare-all", "--share-net",',
  ],
  [
    "the sandbox inherits our variables",
    "src/safety/sandbox.ts",
    '"--clearenv",',
    "",
  ],
  [
    "the mark of a stranger is not removed",
    "src/safety/untrusted.ts",
    'text.replaceAll(mark, "")',
    "text",
  ],
  [
    "there is no limit of turns",
    "src/agent/loop.ts",
    "turns >= maxTurns",
    "turns >= 1e9",
  ],
  [
    "an expired lease can finish a job",
    "src/runs/queue.ts",
    "lease_until = NULL WHERE id = ? AND lease = ?",
    "lease_until = NULL WHERE id = ? OR lease = ?",
  ],
  [
    "a job left halfway is repeated",
    "src/runs/journal.ts",
    "if (saved && !again)",
    "if (false)",
  ],
];

/** Finds the text although the lines are divided */
const loose = (text: string) =>
  new RegExp(
    text.split(" ").map(RegExp.escape).join("\\s+"),
    "g",
  );

const copy = await mkdtemp("/tmp/mutants-");
await $`cp -r . ${copy}/app`.quiet();
const passes = async () => {
  const run = $`bun test --bail`.cwd(`${copy}/app`);
  return (await run.quiet().nothrow()).exitCode === 0;
};
// If they already failed, everything would seem detected
if (!(await passes()))
  throw new Error("The tests do not pass");

let survivors = 0;
for (const [name, file, from, to] of MUTANTS) {
  const path = `${copy}/app/${file}`;
  const original = await Bun.file(path).text();
  if (original.match(loose(from))?.length !== 1) {
    throw new Error(
      `The text of "${name}" is not in ${file}`,
    );
  }
  await Bun.write(
    path,
    original.replace(loose(from), () => to),
  );
  const survives = await passes();
  await Bun.write(path, original);
  if (survives) survivors++;
  console.log(
    survives ? "SURVIVES" : "detected",
    "-",
    name,
  );
}
console.log(`${survivors} survivors`);
process.exit(survivors > 0 ? 1 : 0);
