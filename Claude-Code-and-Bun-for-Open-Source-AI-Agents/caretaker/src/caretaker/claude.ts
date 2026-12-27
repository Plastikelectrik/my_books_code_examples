import type { Repairer } from "./kit";
import { openCopy, openKit } from "./kit";
import { judge } from "./judge";
import { type Infer, s } from "../agent/schema";

const FORM = s.object({
  title: s.string(
    "what changes, in under 70 characters",
    70,
  ),
  explanation: s.string(
    "cause, correction, and doubts",
    1500,
  ),
});

/** Only what is needed for this task */
const TOOLS = [
  "Read",
  "Grep",
  "Glob",
  "Edit",
  "Bash(bun test)",
  "Bash(bun test *)",
];

export const repairWithClaude: Repairer = async (
  app,
  run,
  round,
  evidence,
  feedback,
  signal,
) => {
  const { trace } = openKit(app, run, `claude-${round}`);
  const copy = await openCopy(app);
  const { root } = copy.space;
  const test = `${root}/${evidence.file}`;
  await Bun.write(test, evidence.content);

  const task = [
    `The test ${evidence.file} fails. Find the cause, and
correct it with the smallest reasonable change. Do not modify
tests, configuration, or dependencies.`,
    evidence.output,
    feedback &&
      `A maintainer rejected it before: ${feedback}`,
  ];
  try {
    const child = Bun.spawn(
      [
        process.env.CLAUDE_BIN ?? "claude",
        "--print",
        ...["--output-format", "json"],
        ...["--json-schema", JSON.stringify(FORM.json)],
        ...["--allowedTools", TOOLS.join(",")],
        // It cannot ask: there is nobody to answer
        ...["--permission-mode", "manual"],
        ...["--max-turns", "40"],
        "--strict-mcp-config",
        "--no-session-persistence",
      ],
      {
        cwd: root,
        stdin: new Blob([
          task.filter(Boolean).join("\n\n"),
        ]),
        stdout: "pipe",
        stderr: "ignore",
        signal,
        timeout: 20 * 60_000,
      },
    );
    const output = await new Response(
      child.stdout,
    ).text();
    signal.throwIfAborted();
    const answer = JSON.parse(output) as {
      is_error: boolean;
      result?: string;
      structured_output?: unknown;
    };
    trace.save({
      type: "end",
      status: answer.is_error ? "failed" : "done",
      text: answer.result ?? "",
    });
    if (answer.is_error) {
      // For example, that the session has expired: try later
      throw new Error(`Claude Code: ${answer.result}`);
    }
    const form = FORM.parse(answer.structured_output);
    if (!form.ok) return null;

    // It has worked in its copy. We only want the changes
    await Bun.file(test).delete();
    const diff = await copy.diff();
    const proof = await judge(
      app,
      evidence,
      diff,
      signal,
    );
    if (!proof.ok) return null;
    return {
      diff,
      ...(form.value as Infer<typeof FORM>),
    };
  } finally {
    await copy.remove();
  }
};
