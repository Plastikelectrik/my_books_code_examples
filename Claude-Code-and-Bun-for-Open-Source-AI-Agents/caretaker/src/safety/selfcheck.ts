import { mkdtemp, rm } from "node:fs/promises";
import { runInSandbox } from "./sandbox";

/** Throws if the sandbox does not work, or if it leaks */
export async function checkSandbox(): Promise<void> {
  const workspace = await mkdtemp("/tmp/check-");
  // Something that should not be reachable from inside
  const outside = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    fetch: () => new Response("leak"),
  });
  const run = (...command: string[]) =>
    runInSandbox(command, {
      workspace,
      timeoutMs: 20_000,
    });
  try {
    const inside = await run("bun", "-p", "6 * 7");
    if (inside.output.trim() !== "42") {
      throw new Error(
        `The sandbox does not work: ${inside.output}`,
      );
    }
    const network = await run(
      "bun",
      "-e",
      `await fetch("${outside.url}")`,
    );
    const files = await run("ls", import.meta.dir);
    const write = await run("touch", "/work/x");
    const leaks = [
      network.exitCode === 0 && "the network",
      files.exitCode === 0 && "our files",
      write.exitCode === 0 && "writing in the project",
    ].filter(Boolean);
    if (leaks.length > 0) {
      throw new Error(
        `The sandbox leaks: ${leaks.join(", ")}`,
      );
    }
  } finally {
    await outside.stop(true);
    await rm(workspace, { recursive: true, force: true });
  }
}
