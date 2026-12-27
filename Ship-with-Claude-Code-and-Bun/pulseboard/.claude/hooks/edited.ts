import { $ } from "bun";
import { existsSync } from "node:fs";

const input = await Bun.stdin.json();
const file = String(input.tool_input?.file_path ?? "");
if (!/\.(ts|js|css)$/.test(file) || !existsSync(file)) {
  process.exit(0);
}

// First the linter: see the note about the order
const lint = file.endsWith(".css")
  ? null
  : await $`bun lint --max-warnings=0 ${file}`
      .quiet()
      .nothrow();
await $`bun fmt ${file}`.quiet().nothrow();

if (lint && lint.exitCode !== 0) {
  const report = lint.stdout.toString() + lint.stderr;
  console.error(report.slice(0, 2000));
  process.exit(2); // the edit remains: the agent sees why
}
