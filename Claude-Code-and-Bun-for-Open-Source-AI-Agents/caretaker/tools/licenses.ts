/** Usage: bun tools/licenses.ts [FOLDER] */
import { Glob } from "bun";

const root = Bun.argv[2] ?? "node_modules";
const FREE = new Set([
  "MIT",
  "Apache-2.0",
  "ISC",
  "0BSD",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "MPL-2.0",
  "Unlicense",
  "CC0-1.0",
]);

const found = new Map<string, Set<string>>();
const paths = [
  "*/package.json",
  "@*/*/package.json",
].flatMap((pattern) => [
  ...new Glob(pattern).scanSync({
    cwd: root,
    followSymlinks: true,
  }),
]);
for (const path of paths) {
  const pkg = await Bun.file(`${root}/${path}`).json();
  const license =
    typeof pkg.license === "string"
      ? pkg.license
      : "UNKNOWN";
  const names = found.get(license) ?? new Set();
  found.set(license, names.add(pkg.name));
}

let review = 0;
for (const [license, names] of [...found].sort()) {
  const isFree = FREE.has(license);
  if (!isFree) review += names.size;
  const verdict = isFree ? "ok    " : "REVIEW";
  console.log(`${verdict} ${license} (${names.size})`);
  if (!isFree)
    console.log(`         ${[...names].join(", ")}`);
}
console.log(`${review} to review`);
process.exit(review > 0 ? 1 : 0);
