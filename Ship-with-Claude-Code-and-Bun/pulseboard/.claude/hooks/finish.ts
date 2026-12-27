import { $ } from "bun";

const input = await Bun.stdin.json();
// Already continuing because of this hook: do not insist
if (input.stop_hook_active) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;
const status = await $`git status --porcelain -- src test`
  .cwd(root)
  .quiet()
  .nothrow()
  .text();
if (!status.trim()) process.exit(0); // nothing was changed

const verify = await $`bun run verify`
  .cwd(root)
  .quiet()
  .nothrow();
if (verify.exitCode !== 0) {
  const report = verify.stdout.toString() + verify.stderr;
  console.error(
    "`bun run verify` does not pass. Fix the cause. If you " +
      `cannot, say what fails.\n${report.slice(-3000)}`,
  );
  process.exit(2);
}
