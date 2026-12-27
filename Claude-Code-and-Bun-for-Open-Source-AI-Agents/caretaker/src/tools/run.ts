import { s } from "../agent/schema";
import { ToolError, defineTool } from "../agent/tool";
import {
  type SandboxResult,
  runInSandbox,
} from "../safety/sandbox";
import type { Workspace } from "./workspace";

export interface TestReport {
  passed: boolean;
  /** What is shown to the model */
  text: string;
}

/** Removes colors, and the lines that say nothing */
function clean(output: string): string {
  return Bun.stripANSI(output)
    .split("\n")
    .filter((line) => !/^\s*(\(pass\)|✓)/.test(line))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function report(
  result: SandboxResult,
  seconds: number,
): TestReport {
  const text = clean(result.output);
  if (result.timedOut) {
    return {
      passed: false,
      text: `STOPPED after ${seconds} s. Is there an endless
loop, or a test that waits for the network?\n\n${text}`,
    };
  }
  const passed = result.exitCode === 0;
  const title = passed
    ? "PASSED"
    : `FAILED (exit code ${result.exitCode})`;
  return { passed, text: `${title}\n\n${text}` };
}

/** Used by the tool, and also by the judge of Chapter 19 */
export async function runTests(
  space: Workspace,
  file?: string,
  signal?: AbortSignal,
): Promise<TestReport> {
  const seconds = 120;
  const target = file ? [`./${file}`] : [];
  const result = await runInSandbox(
    ["bun", "test", ...target],
    {
      workspace: space.root,
      timeoutMs: seconds * 1000,
      maxOutput: 8_000,
      signal,
    },
  );
  return report(result, seconds);
}

export function runTestsTool(space: Workspace) {
  return defineTool({
    name: "run_tests",
    description:
      "Run the tests of the project, or of one file. There " +
      "is no network. Returns PASSED or FAILED and the " +
      "failures. Run one file while you work, and all of " +
      "them before you finish.",
    input: s.object({
      file: s.optional(
        s.string('for example "test/a.test.ts"'),
      ),
    }),
    async run({ file }, { signal }) {
      if (file) {
        space.path(file); // throws if it is outside
        if (!/^[\w./-]+\.test\.[jt]sx?$/.test(file)) {
          throw new ToolError(
            "file: must be a test file",
          );
        }
      }
      return (await runTests(space, file, signal)).text;
    },
  });
}
