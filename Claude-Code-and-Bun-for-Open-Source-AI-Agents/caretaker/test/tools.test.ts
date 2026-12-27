import { beforeEach, expect, test } from "bun:test";
import {
  mkdir,
  mkdtemp,
  symlink,
} from "node:fs/promises";
import { type Tool, ToolError } from "../src/agent/tool";
import { editTools } from "../src/tools/edit";
import { readTools } from "../src/tools/read";
import { openWorkspace } from "../src/tools/workspace";

let root: string;
let tools: Map<string, Tool>;

beforeEach(async () => {
  root = await mkdtemp("/tmp/space-");
  await mkdir(`${root}/src`);
  await Bun.write(
    `${root}/src/price.ts`,
    'const tax = 0.21;\nexport const label = "tax";\n' +
      "export const net = (p: number) => p / (1 + tax);\n",
  );
  await Bun.write(`${root}/.env`, "TOKEN=secret");
  await symlink("/etc", `${root}/link`);
  const space = openWorkspace(root);
  tools = new Map(
    [...readTools(space), ...editTools(space)].map(
      (t) => [t.spec.name, t],
    ),
  );
});

const { signal } = new AbortController();
const call = (name: string, input: object) =>
  tools.get(name)!.run(input, { signal });
const refuses = async (
  name: string,
  input: object,
  why: string,
) => {
  const error = await call(name, input).then(
    () => null,
    (e: unknown) => e,
  );
  expect(error).toBeInstanceOf(ToolError);
  expect((error as Error).message).toContain(why);
};

test("reads with line numbers and the total", async () => {
  const text = await call("read_file", {
    path: "src/price.ts",
    lines: 1,
  });
  expect(text).toBe(
    "src/price.ts, lines 1-1 of 4\n1 const tax = 0.21;",
  );
});

test("suggests the path that was probably meant", async () => {
  await refuses(
    "read_file",
    { path: "price.ts" },
    "Did you mean src/price.ts?",
  );
});

test.each([
  ["../outside.txt", "outside the project"],
  ["/etc/passwd", "outside the project"],
  ["link/passwd", "outside the project"],
  ["link/new-file", "outside the project"],
  [".env", "not available"],
  [".git/config", "not available"],
])("does not leave its folder: %s", async (path, why) => {
  await refuses("read_file", { path }, why);
  await refuses(
    "create_file",
    { path, content: "x" },
    why,
  );
});

test("search does not see secrets", async () => {
  const result = await call("search", { text: "secret" });
  expect(result).toBe('"secret" was not found');
});

test.each(["../*", "link/*", "/etc/*"])(
  "a pattern does not leave either: %s",
  async (pattern) => {
    const files = await call("list_files", { pattern });
    expect(files).toBe(`No file matches ${pattern}`);
    const found = await call("search", {
      text: "a",
      pattern,
    });
    expect(found).toBe('"a" was not found');
  },
);

test("edits only when there is no doubt", async () => {
  const path = "src/price.ts";
  const edit = (old_text: string, new_text: string) => ({
    path,
    old_text,
    new_text,
  });
  await refuses(
    "edit_file",
    edit("tax", "vat"),
    "lines 1, 2, 3",
  );
  await refuses(
    "edit_file",
    edit("vat", "x"),
    "not found",
  );
  await refuses(
    "edit_file",
    edit("const  tax", "x"),
    "the spaces",
  );
  expect(
    await Bun.file(`${root}/${path}`).text(),
  ).toContain("const tax = 0.21");
  const answer = await call(
    "edit_file",
    edit("0.21", "0.1"),
  );
  expect(answer).toContain("1 const tax = 0.1;");
});

test("dollar signs are written as they are", async () => {
  const new_text = "const s = `$& $1 $'`; // tax";
  await call("edit_file", {
    path: "src/price.ts",
    old_text: "const tax = 0.21;",
    new_text,
  });
  const text = await Bun.file(
    `${root}/src/price.ts`,
  ).text();
  expect(text.split("\n")[0]).toBe(new_text);
});

test("long results are cut, and say so", async () => {
  await Bun.write(
    `${root}/big.txt`,
    "needle\n".repeat(80),
  );
  const result = await call("search", { text: "needle" });
  expect(result).toEndWith("(50 of 80 results)");
});
