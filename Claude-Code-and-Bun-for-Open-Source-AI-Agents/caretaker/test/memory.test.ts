import { beforeEach, expect, test } from "bun:test";
import { ToolError } from "../src/agent/tool";
import {
  type Memory,
  openMemory,
} from "../src/memory/store";
import { memoryTools } from "../src/tools/memory";

let memory: Memory;
beforeEach(() => {
  memory = openMemory(":memory:");
});
const doc = (
  source: string,
  title: string,
  text: string,
) => memory.save({ kind: "doc", source, title, text }, 0);

test("finds other forms of a word", () => {
  doc("a", "Errors", "The program crashed while saving");
  const [found] = memory.search("doc", "crashes on save");
  expect(found?.source).toBe("a");
});

test("all the words before some of them", () => {
  doc("one", "Proxy", "how to use a proxy");
  doc("both", "Network", "install behind a proxy");
  const found = memory.search("doc", "install proxy");
  expect(found.map((f) => f.source)).toEqual([
    "both",
    "one",
  ]);
});

test.each([
  "C++ AND (crash",
  '"',
  "title:x OR *",
  "   ",
  "é",
])("a strange search does not fail: %p", (text) => {
  doc("a", "x", "y");
  expect(() => memory.search("doc", text)).not.toThrow();
});

test("a new version replaces the old one", () => {
  doc("guide", "Port", "The port is 3000");
  doc("guide", "Port", "The port is 8080");
  expect(memory.search("doc", "port")).toHaveLength(1);
  expect(memory.search("doc", "3000")).toEqual([]);
});

test("each kind is searched separately", () => {
  doc("a", "Port", "text");
  expect(memory.search("note", "port")).toEqual([]);
});

test("notes have a limit and an origin", async () => {
  const tools = memoryTools(memory, { run: "run-7" });
  const save = tools.find(
    (t) => t.spec.name === "save_note",
  )!;
  const { signal } = new AbortController();
  const note = {
    title: "Tests need PORT",
    text: "seen in ci.yml",
  };
  for (let i = 0; i < 3; i++)
    await save.run(note, { signal });
  await expect(
    save.run(note, { signal }),
  ).rejects.toThrow(ToolError);
  expect(
    memory.list("note").map((n) => n.source),
  ).toEqual(["run-7#3", "run-7#2", "run-7#1"]);
});
