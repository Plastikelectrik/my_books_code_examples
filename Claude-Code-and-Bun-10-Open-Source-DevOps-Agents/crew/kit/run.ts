export interface RunOptions {
  cwd?: string;
  input?: string;
  env?: Record<string, string | undefined>;
  timeoutMs?: number;
  /** Characters to keep of each output */
  max?: number;
}

export interface Ran {
  /** Null if we had to stop it */
  code: number | null;
  out: string;
  err: string;
}

async function read(
  stream: ReadableStream<Uint8Array>,
  max: number,
): Promise<string> {
  const decoder = new TextDecoder();
  let text = "";
  // It reads to the end, so that the program does not block
  for await (const chunk of stream) {
    if (text.length < max) {
      text += decoder.decode(chunk, { stream: true });
    }
  }
  return text.length > max
    ? `${text.slice(0, max)}\n[cut]`
    : text;
}

/** The command is a list: no shell, no surprises with quotes */
export async function run(
  command: string[],
  options: RunOptions = {},
): Promise<Ran> {
  const { timeoutMs = 60_000, max = 5_000_000 } = options;
  const child = Bun.spawn(command, {
    cwd: options.cwd,
    env: { ...process.env, ...options.env },
    stdin: new Blob([options.input ?? ""]),
    stdout: "pipe",
    stderr: "pipe",
    timeout: timeoutMs,
    killSignal: "SIGKILL",
  });
  const [out, err] = await Promise.all([
    read(child.stdout, max),
    read(child.stderr, max),
    child.exited,
  ]);
  return { code: child.exitCode, out, err };
}

/** For commands that must work: it returns their output */
export async function must(
  command: string[],
  options: RunOptions = {},
): Promise<string> {
  const { code, out, err } = await run(command, options);
  if (code === 0) return out;
  const why = (err || out).trim().slice(-500);
  throw new Error(
    `${command.join(" ")} ended with ${code}: ${why}`,
  );
}
