import { realpathSync } from "node:fs";

export interface SandboxOptions {
  /** The only folder of ours that it sees, as /work */
  workspace: string;
  /** Without this, the project can be read but not changed */
  writable?: boolean;
  timeoutMs?: number;
  maxOutput?: number;
  signal?: AbortSignal;
}

export interface SandboxResult {
  exitCode: number | null;
  /** Both outputs, mixed in the order in which they arrived */
  output: string;
  timedOut: boolean;
  /** Characters that were left out */
  omitted: number;
}

/** Programs of the system, only for reading */
function systemMounts(): string[] {
  // The program that is executing us: Bun itself
  const bun = realpathSync(process.execPath);
  return [
    ...["--ro-bind", "/usr", "/usr"],
    ...["--symlink", "usr/bin", "/bin"],
    ...["--symlink", "usr/lib", "/lib"],
    ...["--symlink", "usr/lib64", "/lib64"],
    ...["--ro-bind", bun, "/opt/bun/bun"],
    ...["--proc", "/proc", "--dev", "/dev"],
    ...["--tmpfs", "/tmp"],
  ];
}

export function sandboxCommand(
  command: string[],
  options: SandboxOptions,
): string[] {
  const { workspace, writable = false } = options;
  return [
    "bwrap",
    // New processes, network, users... all of them empty
    "--unshare-all",
    // If we die, it dies. And it cannot type in our terminal
    ...["--die-with-parent", "--new-session"],
    ...systemMounts(),
    ...[
      writable ? "--bind" : "--ro-bind",
      workspace,
      "/work",
    ],
    ...["--chdir", "/work"],
    // Our variables, with our keys, do not enter
    "--clearenv",
    ...["--setenv", "PATH", "/opt/bun:/usr/bin"],
    ...["--setenv", "HOME", "/tmp"],
    ...["--setenv", "CI", "1"],
    "--",
    ...command,
  ];
}

export async function runInSandbox(
  command: string[],
  options: SandboxOptions,
): Promise<SandboxResult> {
  const { timeoutMs = 60_000, maxOutput = 20_000 } =
    options;
  const child = Bun.spawn(
    sandboxCommand(command, options),
    {
      stdin: "ignore",
      stdout: "pipe",
      stderr: "pipe",
    },
  );
  let timedOut = false;
  const stop = () => child.kill("SIGKILL");
  const timer = setTimeout(() => {
    timedOut = true;
    stop();
  }, timeoutMs);
  options.signal?.addEventListener("abort", stop);

  // The beginning says what it is, and the end how it went.
  // We keep both, and count what is in the middle
  let head = "";
  let tail = "";
  let total = 0;
  const half = maxOutput / 2;
  async function read(
    stream: ReadableStream<Uint8Array>,
  ) {
    const decoder = new TextDecoder();
    for await (const chunk of stream) {
      const text = decoder.decode(chunk, {
        stream: true,
      });
      total += text.length;
      const room = half - head.length;
      head += text.slice(0, Math.max(0, room));
      tail += text.slice(Math.max(0, room));
      if (tail.length > half * 2)
        tail = tail.slice(-half);
    }
  }
  try {
    await Promise.all([
      read(child.stdout),
      read(child.stderr),
    ]);
    await child.exited;
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", stop);
  }
  options.signal?.throwIfAborted();
  tail = tail.slice(-half);
  const omitted = total - head.length - tail.length;
  const middle =
    omitted > 0
      ? `\n... ${omitted} characters omitted ...\n`
      : "";
  return {
    exitCode: child.exitCode,
    output: head + middle + tail,
    timedOut,
    omitted,
  };
}
