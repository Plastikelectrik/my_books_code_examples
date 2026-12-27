import { $ } from "bun";
import { beforeEach, expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { runInSandbox } from "../src/safety/sandbox";
import { checkout } from "../src/tools/checkout";
import { runTestsTool } from "../src/tools/run";
import { openWorkspace } from "../src/tools/workspace";

const signal = new AbortController().signal;
let folder: string;
beforeEach(async () => {
  folder = await mkdtemp("/tmp/sand-");
});
const sh = (script: string, options = {}) =>
  runInSandbox(["sh", "-c", script], {
    workspace: folder,
    ...options,
  });

test("the project can be read, but not changed", async () => {
  await Bun.write(`${folder}/a.txt`, "hello");
  expect((await sh("cat a.txt")).output).toBe("hello");
  expect((await sh("echo x > a.txt")).exitCode).not.toBe(
    0,
  );
  await sh("echo x > b.txt", { writable: true });
  expect(await Bun.file(`${folder}/b.txt`).exists()).toBe(
    true,
  );
});

test("our variables and files are not there", async () => {
  process.env.SECRET_FOR_TEST = "abc";
  const { output } = await sh(
    "env; ls /; ls /root /home /etc",
  );
  expect(output).not.toContain("abc");
  expect(output).toContain("No such file");
});

test("keeps the beginning and the end", async () => {
  const { output, omitted } = await sh(
    "echo START; seq 10000; echo END",
    { maxOutput: 100 },
  );
  expect(output).toStartWith("START");
  expect(output.trimEnd()).toEndWith("END");
  expect(output).toContain(
    `${omitted} characters omitted`,
  );
});

test("cancelling ends the program", async () => {
  const stop = new AbortController();
  setTimeout(() => stop.abort(new Error("enough")), 50);
  const started = performance.now();
  const run = sh("sleep 30", { signal: stop.signal });
  await expect(run).rejects.toThrow("enough");
  expect(performance.now() - started).toBeLessThan(5000);
});

const TEST = (expected: number) => `
import { expect, test } from "bun:test";
test("good", () => {});
test("adds", () => expect(1 + 1).toBe(${expected}));`;

test("reports the failures without the noise", async () => {
  const tool = runTestsTool(openWorkspace(folder));
  await Bun.write(`${folder}/a.test.ts`, TEST(3));
  const failed = await tool.run({}, { signal });
  expect(failed).toStartWith("FAILED");
  expect(failed).toContain("Expected: 3");
  expect(failed).not.toContain("(pass)");

  await Bun.write(`${folder}/a.test.ts`, TEST(2));
  const passed = await tool.run(
    { file: "a.test.ts" },
    { signal },
  );
  expect(passed).toStartWith("PASSED");
});

test.each([
  "../x.test.ts",
  "a.test.ts; ls",
  "package.json",
])("does not run %p", async (file) => {
  const tool = runTestsTool(openWorkspace(folder));
  await expect(
    tool.run({ file }, { signal }),
  ).rejects.toThrow();
});

test("works on a copy, and returns the changes", async () => {
  await Bun.write(`${folder}/a.txt`, "one\n");
  const who = [
    "-c",
    "user.name=t",
    "-c",
    "user.email=t@t.t",
  ];
  await $`git init -q && git add -A && git ${who} commit -qm x`
    .cwd(folder)
    .quiet();
  const copy = await checkout(folder);
  await Bun.write(`${copy.space.root}/a.txt`, "two\n");
  await Bun.write(`${copy.space.root}/new.txt`, "new\n");
  const diff = await copy.diff();
  expect(diff).toContain("-one\n+two");
  expect(diff).toContain("+++ b/new.txt");
  expect(await Bun.file(`${folder}/a.txt`).text()).toBe(
    "one\n",
  );
  await copy.remove();
  expect(await Bun.file(copy.space.root).exists()).toBe(
    false,
  );
});
