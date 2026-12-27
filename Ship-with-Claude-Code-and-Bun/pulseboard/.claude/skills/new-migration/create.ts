import { Glob } from "bun";

const name = Bun.argv[2] ?? "";
if (!/^[a-z][a-z0-9_]{2,40}$/.test(name)) {
  console.error("Usage: create.ts lowercase_name");
  process.exit(1);
}

const folder = "src/db/sql";
const files = [
  ...new Glob("*.sql").scanSync(folder),
].sort();
const last = Number(files.at(-1)?.slice(0, 3) ?? 0);
const number = String(last + 1).padStart(3, "0");
const id = `${number}_${name}`;

await Bun.write(`${folder}/${id}.sql`, `-- ${id}\n`);

const path = "src/db/open.ts";
const code = await Bun.file(path).text();
const variable = `v${last + 1}`;
const updated = code
  .replace(
    /(import v\d+ from [^;]+;\n)(?!import v)/,
    `$1import ${variable} from "./sql/${id}.sql" ` +
      `with { type: "text" };\n`,
  )
  .replace(
    /(\{ name: "\d+_\w+", sql: v\d+ \},\n)(?=\];)/,
    `$1  { name: "${id}", sql: ${variable} },\n`,
  );
if (updated.split(variable).length !== 3) {
  throw new Error(
    `${path} does not have the expected form`,
  );
}
await Bun.write(path, updated);
console.log(`Created ${folder}/${id}.sql`);
console.log(`Registered in ${path}`);
