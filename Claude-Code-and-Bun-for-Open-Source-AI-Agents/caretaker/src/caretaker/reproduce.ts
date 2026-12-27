import { outcomeTool } from "../agent/outcome";
import { s } from "../agent/schema";
import { createStuckDetector } from "../agent/stuck";
import { defineTool } from "../agent/tool";
import { runUntilProved } from "../agent/verified";
import { RULES, wrap } from "../safety/untrusted";
import { readTools } from "../tools/read";
import { runTests } from "../tools/run";
import { type Caretaker, openCopy, openKit } from "./kit";
import type { Issue } from "./triage";

/** A test that fails: the definition of the problem */
export interface Evidence {
  file: string;
  content: string;
  /** A text that appears in the failure */
  symptom: string;
  output: string;
}

const SYSTEM = `You reproduce bugs of a TypeScript project that
uses "bun test". Your work is to write ONE test that fails
because of the bug in the report, and that would pass without
the bug.

- First look for the code that is involved, and read it.
- Check what a user expects, and not the internal details.
- The test must be small, and must not use the network.
- Do not correct the bug. You cannot change the code.
- If you cannot reproduce it, say so. It is a useful result.

${RULES}`;

export async function reproduce(
  app: Caretaker,
  run: string,
  issue: Issue,
  signal: AbortSignal,
): Promise<Evidence | null> {
  const kit = openKit(app, run, "reproduce");
  const copy = await openCopy(app);
  const file = `test/caretaker/issue-${issue.number}.test.ts`;
  const path = `${copy.space.root}/${file}`;

  // It cannot choose the file: there is only one
  const writeTest = defineTool({
    name: "write_test",
    description: `Write the complete test. It goes to ${file}`,
    input: s.object({
      content: s.string("TypeScript", 8000),
    }),
    async run({ content }) {
      await Bun.write(path, content);
      return "Saved. Now use run_test";
    },
  });
  const runTest = defineTool({
    name: "run_test",
    description: "Run your test, and see how it fails",
    input: s.object({}),
    run: async (_, { signal }) =>
      (await runTests(copy.space, file, signal)).text,
  });
  const outcome = outcomeTool({
    name: "finish",
    description: "Say whether you have reproduced it",
    input: s.object({
      reproduced: s.oneOf("result", ["yes", "no"]),
      symptom: s.string(
        "exact words of the failure that show the bug, or " +
          "why it could not be reproduced",
        300,
      ),
    }),
  });
  const stuck = createStuckDetector({ warn: 3, stop: 5 });
  let output = "";

  try {
    const result = await runUntilProved({
      model: kit.model,
      system: SYSTEM,
      tools: kit.tools(
        [
          ...readTools(copy.space),
          writeTest,
          runTest,
          outcome.tool,
        ],
        ["write_test", "finish"],
      ),
      task: `Reproduce this report:\n\n${wrap({
        source: `issue #${issue.number}`,
        text: `${issue.title}\n\n${issue.body}`.slice(
          0,
          20_000,
        ),
      })}`,
      maxTurns: 25,
      signal,
      async beforeTool(call, tool) {
        const verdict = stuck.check(call);
        if (verdict.allow && !tool.readOnly)
          stuck.changed();
        return verdict;
      },
      async verify() {
        const value = outcome.value();
        if (!value)
          return { ok: false, why: "Use finish" };
        if (value.reproduced === "no")
          return { ok: true };
        if (!(await Bun.file(path).exists())) {
          return { ok: false, why: "There is no test" };
        }
        const report = await runTests(
          copy.space,
          file,
          signal,
        );
        output = report.text;
        if (report.passed) {
          return {
            ok: false,
            why: "The test passes: no bug",
          };
        }
        // A syntax error is also a failure, but not this one
        return output.includes(value.symptom)
          ? { ok: true }
          : {
              ok: false,
              why: `"${value.symptom}" is not in:\n${output}`,
            };
      },
    });
    kit.trace.save({ type: "end", ...result });
    const value = outcome.value();
    if (!result.proved || value?.reproduced !== "yes")
      return null;
    const content = await Bun.file(path).text();
    return {
      file,
      content,
      symptom: value.symptom,
      output,
    };
  } finally {
    await copy.remove();
  }
}
