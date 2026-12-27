/** Usage: bun tools/frozen.ts BASE */
import { $ } from "bun";

const base = Bun.argv[2] ?? "origin/main";
// D: deleted, M: modified, R: renamed
const options = ["--name-status", "--diff-filter=DMR"];
const range = `${base}...HEAD`;
const changed =
  await $`git diff ${options} ${range} -- src/db/sql`.text();

if (changed.trim()) {
  console.error("Committed migrations were changed:");
  console.error(changed.trim());
  process.exit(1);
}
console.log("Migrations: only additions, or none");
