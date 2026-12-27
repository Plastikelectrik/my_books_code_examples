import { $ } from "bun";

const run = async (command: string[]) =>
  (await $`${command}`.quiet().nothrow().text()).trim();

const branch = await run([
  "git",
  "branch",
  "--show-current",
]);
const changes = await run(["git", "status", "--short"]);
const pending = changes ? changes.split("\n").length : 0;

console.log(`Current branch: ${branch || "none"}`);
console.log(`Files with changes: ${pending}`);
for (const file of ["HANDOVER.md", "MIGRATION.md"]) {
  if (await Bun.file(file).exists()) {
    console.log(
      `There is work in progress: read ${file}`,
    );
  }
}
