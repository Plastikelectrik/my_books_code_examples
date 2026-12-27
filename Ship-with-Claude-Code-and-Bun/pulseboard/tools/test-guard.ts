/** Usage: bun tools/test-guard.ts [BASE], by default HEAD */
import { $ } from "bun";

const base = Bun.argv[2] ?? "HEAD";
const diff =
  await $`git diff -U0 ${base} -- "*.test.ts"`.text();

const count = (sign: string, pattern: RegExp) =>
  diff
    .split("\n")
    .filter(
      (line) =>
        line.startsWith(sign) && pattern.test(line),
    ).length;

const warnings: string[] = [];
for (const [what, pattern] of [
  ["tests", /\btest(\.each)?\(/],
  ["expectations", /\bexpect\(/],
] as const) {
  const removed = count("-", pattern);
  const added = count("+", pattern);
  if (removed > added) {
    warnings.push(`${removed - added} fewer ${what}`);
  }
}
const skipped = count("+", /\.(skip|todo|failing)\b/);
if (skipped > 0) warnings.push(`${skipped} skipped`);
const weaker = count("+", /toBeDefined|toBeTruthy|any\(/);
if (weaker > 0)
  warnings.push(`${weaker} vague comparisons`);

if (warnings.length > 0) {
  console.log(`Review the tests: ${warnings.join(", ")}`);
  process.exit(1);
}
console.log("The tests have not been weakened");
