import { outcomeTool } from "../agent/outcome";
import { s } from "../agent/schema";
import { createStuckDetector } from "../agent/stuck";
import { runUntilProved } from "../agent/verified";
import { editTools } from "../tools/edit";
import { readTools } from "../tools/read";
import { runTestsTool } from "../tools/run";
import { PROTECTED, judge } from "./judge";
import { type Caretaker, openCopy, openKit } from "./kit";
import type { Evidence } from "./reproduce";

export interface Fix {
  diff: string;
  title: string;
  explanation: string;
}

const SYSTEM = `You correct bugs of a TypeScript project. You
receive a test that fails. Find the cause, and correct it with
the smallest change that a maintainer would accept.

- Correct the cause, not the example of the test.
- Do not change tests, configuration, or dependencies.
- Follow the style of the code around it.
- Run the new test while you work, and all of them at the end.
- If the correction needs a decision about the design, stop and
  explain it. A person will decide.`;

export async function repair(
  app: Caretaker,
  run: string,
  round: number,
  evidence: Evidence,
  feedback: string,
  signal: AbortSignal,
): Promise<Fix | null> {
  const kit = openKit(app, run, `repair-${round}`);
  const copy = await openCopy(app);
  await Bun.write(
    `${copy.space.root}/${evidence.file}`,
    evidence.content,
  );
  const outcome = outcomeTool({
    name: "finish",
    description:
      "Describe the change for the person who reviews it",
    input: s.object({
      title: s.string(
        "what changes, in under 70 characters",
        70,
      ),
      explanation: s.string(
        "the cause, the correction, and what you doubt",
        1500,
      ),
    }),
  });
  const stuck = createStuckDetector({ warn: 3, stop: 5 });

  /** The changes, without the test that we added */
  async function diff() {
    const { root } = copy.space;
    const test = Bun.file(`${root}/${evidence.file}`);
    if (await test.exists()) await test.delete();
    const text = await copy.diff();
    await Bun.write(
      `${root}/${evidence.file}`,
      evidence.content,
    );
    return text;
  }

  try {
    const result = await runUntilProved({
      model: kit.model,
      system: SYSTEM,
      tools: kit.tools(
        [
          ...readTools(copy.space),
          ...editTools(copy.space),
          runTestsTool(copy.space),
          outcome.tool,
        ],
        ["edit_file", "create_file", "finish"],
      ),
      task: [
        `This test fails: ${evidence.file}`,
        evidence.output,
        feedback &&
          `A maintainer rejected it before: ${feedback}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      maxTurns: 40,
      signal,
      async beforeTool(call, tool) {
        const { path } = (call.input ?? {}) as {
          path?: unknown;
        };
        const isChange =
          call.name.endsWith("_file") && !tool.readOnly;
        if (isChange && PROTECTED.test(String(path))) {
          const why =
            "only a person can change this file";
          return { allow: false, why };
        }
        const verdict = stuck.check(call);
        if (verdict.allow && !tool.readOnly)
          stuck.changed();
        return verdict;
      },
      async verify() {
        if (!outcome.value())
          return { ok: false, why: "Use finish" };
        return judge(app, evidence, await diff(), signal);
      },
    });
    kit.trace.save({ type: "end", ...result });
    const value = outcome.value();
    if (!result.proved || !value) return null;
    return { diff: await diff(), ...value };
  } finally {
    await copy.remove();
  }
}
