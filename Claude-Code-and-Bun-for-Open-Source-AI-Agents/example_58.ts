import { mkdtemp } from "node:fs/promises";
import { runInSandbox } from "./caretaker/src/safety/sandbox";

const workspace = await mkdtemp("/tmp/room-");
const run = (script: string, options = {}) =>
  runInSandbox(["sh", "-c", script], {
    workspace,
    ...options,
  });

const forever = await run("echo working; sleep 60", {
  timeoutMs: 300,
});
console.log(
  "1.",
  forever.timedOut,
  forever.output.trim(),
);

const noisy = await run("yes hello | head -c 5000000", {
  maxOutput: 60,
});
console.log(
  "2.",
  noisy.exitCode,
  noisy.omitted,
  "omitted",
);

// It tries to leave a process alive when it finishes
const mark = `/tmp/survivor`;
await run(`(sleep 1; touch ${mark}) & echo bye`);
await Bun.sleep(1500);
console.log(
  "3. survived:",
  await Bun.file(mark).exists(),
);
