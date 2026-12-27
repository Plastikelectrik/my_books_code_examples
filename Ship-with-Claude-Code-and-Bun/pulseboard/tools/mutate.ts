/**
 * Changes the code in small ways, one at a time, and checks
 * that some test fails. Works on a copy of the project.
 * Usage: bun tools/mutate.ts FILE TEST
 */
import { $ } from "bun";
import { mkdtemp, symlink } from "node:fs/promises";

const [file, testFile] = Bun.argv.slice(2);
if (!file || !testFile)
  throw new Error("FILE and TEST needed");

const copy = await mkdtemp("/tmp/mutate-");
await $`cp -r src test package.json tsconfig.json ${copy}`;
const modules = `${process.cwd()}/node_modules`;
await symlink(modules, `${copy}/node_modules`);

const CHANGES: [RegExp, string][] = [
  [/ < /g, " <= "],
  [/ > /g, " >= "],
  [/ >= /g, " > "],
  [/ <= /g, " < "],
  [/ === /g, " !== "],
  [/ !== /g, " === "],
  [/ && /g, " || "],
  [/ \|\| /g, " && "],
  [/\btrue\b/g, "false"],
  [/\bfalse\b/g, "true"],
];

const original = await Bun.file(file).text();
let total = 0;
const survivors: string[] = [];

for (const [pattern, replacement] of CHANGES) {
  for (const match of original.matchAll(pattern)) {
    const at = match.index;
    const line = original.slice(0, at).split("\n").length;
    const text = original.split("\n")[line - 1]!.trim();
    if (/^(\*|\/\/|\/\*)|^\| \{/.test(text)) continue;

    const mutated =
      original.slice(0, at) +
      replacement +
      original.slice(at + match[0].length);
    await Bun.write(`${copy}/${file}`, mutated);
    const run = await $`bun test ./${testFile}`
      .cwd(copy)
      .quiet()
      .nothrow();
    total++;
    if (run.exitCode === 0) {
      const [from, to] = [
        match[0].trim(),
        replacement.trim(),
      ];
      survivors.push(
        `  line ${line}: ${from} -> ${to}\n    ${text}`,
      );
    }
  }
}
console.log(
  `${file}: ${total - survivors.length} of ${total}`,
);
if (survivors.length > 0) {
  console.log(`Nobody noticed:\n${survivors.join("\n")}`);
}
