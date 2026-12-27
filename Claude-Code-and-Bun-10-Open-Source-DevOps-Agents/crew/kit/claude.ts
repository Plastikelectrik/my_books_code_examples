import {
  type Ask,
  type Engine,
  EngineError,
} from "./engine";
import {
  type From,
  type Shape,
  faults,
  toJsonSchema,
} from "./shape";

export interface ClaudeOptions {
  /** The program to start. Tests use another one */
  bin?: string[];
  model?: string;
  timeoutMs?: number;
}

/** What it may see of our environment, and nothing else */
const PASS = [
  "PATH",
  "HOME",
  "ANTHROPIC_API_KEY",
  "CLAUDE_CODE_OAUTH_TOKEN",
  "CLAUDE_CONFIG_DIR",
  "HTTPS_PROXY",
];

export function commandLine<S extends Shape>(
  job: Ask<S>,
  options: ClaudeOptions,
): string[] {
  const { tools = [], mcp, turns = 10, usd = 0.5 } = job;
  const allowed = [...tools, ...(mcp?.tools ?? [])];
  // "Bash(bun test)" allows a command. The tool is "Bash"
  const names = tools.map((t) => t.replace(/\(.*/, ""));
  return [
    ...(options.bin ?? ["claude"]),
    "--print",
    ...["--output-format", "json"],
    ...[
      "--json-schema",
      JSON.stringify(toJsonSchema(job.shape)),
    ],
    ...["--append-system-prompt", job.role],
    ...["--tools", [...new Set(names)].join(",")],
    ...(allowed.length
      ? ["--allowedTools", allowed.join(",")]
      : []),
    ...(mcp
      ? ["--mcp-config", JSON.stringify(mcp.config)]
      : []),
    ...["--permission-mode", "manual"],
    ...["--max-turns", String(turns)],
    ...["--max-budget-usd", String(usd)],
    ...(options.model ? ["--model", options.model] : []),
    "--strict-mcp-config",
    "--no-session-persistence",
  ];
}

interface Output {
  is_error: boolean;
  result?: string;
  structured_output?: unknown;
  total_cost_usd?: number;
  num_turns?: number;
}

export function claudeEngine(
  options: ClaudeOptions = {},
): Engine {
  const { timeoutMs = 10 * 60_000 } = options;
  const env = Object.fromEntries(
    PASS.flatMap((name) => {
      const value = process.env[name];
      return value ? [[name, value]] : [];
    }),
  );

  return {
    name: options.model ?? "claude",
    async ask<const S extends Shape>(job: Ask<S>) {
      const started = performance.now();
      const child = Bun.spawn(commandLine(job, options), {
        cwd: job.cwd,
        env,
        // The task goes in here: it may not fit in an argument
        stdin: new Blob([job.task]),
        stdout: "pipe",
        stderr: "pipe",
        timeout: timeoutMs,
      });
      const [out, err] = await Promise.all([
        new Response(child.stdout).text(),
        new Response(child.stderr).text(),
        child.exited,
      ]);
      let output: Output;
      try {
        output = JSON.parse(out);
      } catch {
        const why = child.killed
          ? "it took too long"
          : err.trim();
        throw new EngineError(
          `No answer: ${why.slice(0, 300)}`,
        );
      }
      if (output.is_error) {
        throw new EngineError(
          output.result ?? "Unknown error",
        );
      }
      const wrong = faults(
        job.shape,
        output.structured_output,
      );
      if (wrong.length > 0) {
        throw new EngineError(
          `Bad answer. ${wrong.join("; ")}`,
        );
      }
      return {
        value: output.structured_output as From<S>,
        usd: output.total_cost_usd ?? 0,
        turns: output.num_turns ?? 0,
        ms: Math.round(performance.now() - started),
      };
    },
  };
}
