import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { runInSandbox } from "../src/safety/sandbox";

test("the sandbox has no network", async () => {
  const workspace = await mkdtemp("/tmp/guard-");
  const server = Bun.serve({
    port: 0,
    fetch: () => new Response(),
  });
  const code = `await fetch("${server.url}")`;
  // From here it works: otherwise the test proves nothing
  const here = Bun.spawn(["bun", "-e", code]);
  expect(await here.exited).toBe(0);
  const there = await runInSandbox(["bun", "-e", code], {
    workspace,
  });
  expect(there.exitCode).not.toBe(0);
  await server.stop(true);
});

test("the sandbox knows exactly four variables", async () => {
  const workspace = await mkdtemp("/tmp/guard-");
  const { output } = await runInSandbox(["env"], {
    workspace,
  });
  const names = output.trim().split("\n");
  expect(
    names.map((v) => v.split("=")[0]).sort(),
  ).toEqual(["CI", "HOME", "PATH", "PWD"]);
});
