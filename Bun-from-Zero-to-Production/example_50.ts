import { $ } from "bun";

const steps = {
  "Working tree is clean": async () => {
    const changes =
      await $`git status --porcelain`.text();
    if (changes.trim())
      throw new Error("Commit your changes");
  },
  "Branch is main": async () => {
    const name =
      await $`git branch --show-current`.text();
    if (name.trim() !== "main")
      throw new Error("Switch to main");
  },
  "Types are correct": () => $`bun check`.quiet(),
  "Tests pass": () => $`bun test`.quiet(),
};

for (const [name, run] of Object.entries(steps)) {
  const start = performance.now();
  try {
    await run();
    const ms = Math.round(performance.now() - start);
    console.log(`ok    ${name} (${ms} ms)`);
  } catch (error) {
    console.error(
      `fail  ${name}: ${(error as Error).message}`,
    );
    process.exit(1);
  }
}
console.log("Ready to release");
