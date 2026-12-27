import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: { ext: { type: "string", default: "ts" } },
});

const folder = positionals[0] ?? ".";
const glob = new Bun.Glob(`**/*.${values.ext}`);

let files = 0;
let lines = 0;
for await (const path of glob.scan(folder)) {
  if (path.includes("node_modules")) continue;
  const text = await Bun.file(`${folder}/${path}`).text();
  files++;
  lines += text.split("\n").length;
}

console.log(
  `${files} files, ${lines} lines of .${values.ext}`,
);
