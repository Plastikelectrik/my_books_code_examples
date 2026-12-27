import { Glob } from "bun";
import { existsSync } from "node:fs";

const files = ["CLAUDE.md"];
const rules = new Glob(
  ".claude/{rules,skills,agents}/**/*.md",
);
for await (const path of rules.scan({ dot: true })) {
  files.push(path);
}
const { scripts = {} } =
  await Bun.file("package.json").json();

let problems = 0;
function complain(file: string, what: string) {
  console.log(`${file}: ${what}`);
  problems++;
}

for (const file of files.sort()) {
  const text = await Bun.file(file).text();

  // Scripts: "bun run NAME" has to exist in package.json
  for (const [, name] of text.matchAll(
    /bun run ([\w:-]+)/g,
  )) {
    if (!(name! in scripts))
      complain(file, `no script "${name}"`);
  }
  // Paths: src/..., test/..., tools/... with an extension
  const paths = /\b(?:src|test|tools)\/[\w./-]+\.\w+/g;
  for (const [path] of text.matchAll(paths)) {
    if (!existsSync(path))
      complain(file, `no file ${path}`);
  }
}
console.log(
  `${files.length} files, ${problems} problems`,
);
process.exit(problems > 0 ? 1 : 0);
