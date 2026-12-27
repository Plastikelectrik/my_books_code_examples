import { Glob } from "bun";
import { expect, test } from "bun:test";

async function filesWith(
  pattern: RegExp,
  allowed: RegExp,
) {
  const found: string[] = [];
  for await (const path of new Glob(
    "src/**/*.ts",
  ).scan()) {
    const text = await Bun.file(path).text();
    if (pattern.test(text) && !allowed.test(path)) {
      found.push(path);
    }
  }
  return found;
}

test("SQL lives only in src/db", async () => {
  const sql =
    /\b(SELECT .+ FROM|INSERT INTO|DELETE FROM)\b/;
  expect(await filesWith(sql, /^src\/db\//)).toEqual([]);
});

test("functions receive the time as a parameter", async () => {
  const clock = /\bDate\.now\(\)|new Date\(\)/;
  const allowed = /main\.ts|app\.ts|board\.ts|notify\.ts/;
  expect(await filesWith(clock, allowed)).toEqual([]);
});

test("there are no runtime dependencies", async () => {
  const pkg = await Bun.file("package.json").json();
  expect(pkg.dependencies ?? {}).toEqual({});
});
