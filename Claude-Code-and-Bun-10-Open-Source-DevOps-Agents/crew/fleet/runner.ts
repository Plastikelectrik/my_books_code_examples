import type { Outcome } from "../kit/cli";
import type { Queue } from "./queue";

export interface RunnerOptions {
  /** Where the agents are */
  agents: string;
  /** Where they work: the clone of your project */
  cwd: string;
  env: Record<string, string>;
  timeoutMs?: number;
}

export async function runAgent(
  [name, ...args]: string[],
  options: RunnerOptions,
): Promise<{
  code: number | null;
  outcome: Outcome | null;
  err: string;
}> {
  if (!/^[a-z]+$/.test(name ?? ""))
    throw new Error(`No: ${name}`);
  const main = `${options.agents}/${name}/main.ts`;
  const child = Bun.spawn(
    [process.execPath, main, ...args, "--json"],
    {
      cwd: options.cwd,
      // Only what we pass. The secrets of the server stay here
      env: options.env,
      stdout: "pipe",
      stderr: "pipe",
      timeout: options.timeoutMs ?? 30 * 60_000,
    },
  );
  const [out, err] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
    child.exited,
  ]);
  let outcome: Outcome | null = null;
  try {
    outcome = JSON.parse(out);
  } catch {
    // It ended without an answer. The code and `err` say why
  }
  return {
    code: child.exitCode,
    outcome,
    err: err.trim(),
  };
}

/** Works until there is nothing that can be done now */
export async function drain(
  queue: Queue,
  options: RunnerOptions,
  report: (agent: string, text: string) => Promise<void>,
): Promise<number> {
  const running = new Set<Promise<void>>();
  let count = 0;
  for (;;) {
    const job = queue.take();
    if (!job) {
      if (running.size === 0) return count;
      await Promise.race(running);
      continue;
    }
    count++;
    const work = (async () => {
      const command = JSON.parse(job.command) as string[];
      const { code, outcome, err } = await runAgent(
        command,
        options,
      );
      // 0 is fine, 1 found something. The others, no
      const isDone =
        outcome !== null && (code === 0 || code === 1);
      const text =
        outcome?.text ??
        (err || "It ended without a word");
      queue.finish(
        job.id,
        isDone ? "done" : "failed",
        text,
      );
      // Silence is good news: only what matters is reported
      if (code !== 0) await report(job.agent, text);
    })().catch((error: Error) => {
      queue.finish(job.id, "failed", error.message);
    });
    running.add(work);
    work.finally(() => running.delete(work));
  }
}
