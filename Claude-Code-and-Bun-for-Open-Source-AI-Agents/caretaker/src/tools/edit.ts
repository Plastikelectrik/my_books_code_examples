import { existsSync } from "node:fs";
import { s } from "../agent/schema";
import { ToolError, defineTool } from "../agent/tool";
import type { Workspace } from "./workspace";

function occurrences(
  text: string,
  part: string,
): number[] {
  const lines: number[] = [];
  let at = text.indexOf(part);
  while (at !== -1) {
    lines.push(text.slice(0, at).split("\n").length);
    at = text.indexOf(part, at + part.length);
  }
  return lines;
}

export function editTools(space: Workspace) {
  const editFile = defineTool({
    name: "edit_file",
    description:
      "Replace an exact text of a file with another. " +
      "old_text must appear exactly once: include the lines " +
      "around it if necessary. Copy it from read_file " +
      "without the line numbers.",
    input: s.object({
      path: s.string("path from the root of the project"),
      old_text: s.string(
        "text to replace, with its spaces",
      ),
      new_text: s.string("text that takes its place"),
    }),
    async run({ path, old_text, new_text }) {
      const file = Bun.file(space.path(path));
      if (!(await file.exists())) {
        throw new ToolError(`${path}: does not exist`);
      }
      if (!old_text)
        throw new ToolError("old_text: is empty");
      if (old_text === new_text) {
        throw new ToolError(
          "old_text and new_text are the same",
        );
      }
      const text = await file.text();
      const found = occurrences(text, old_text);
      if (found.length === 0) {
        const clean = (t: string) =>
          t.replace(/\s+/g, " ").trim();
        const almost = clean(text).includes(
          clean(old_text),
        );
        throw new ToolError(
          almost
            ? "old_text: the words are right, but the spaces" +
                " or line breaks are not. Read the file again"
            : "old_text: was not found. Read the file again",
        );
      }
      if (found.length > 1) {
        throw new ToolError(
          `old_text: appears on lines ${found.join(", ")}. ` +
            "Include more context to choose one",
        );
      }
      const updated = text.replace(
        old_text,
        () => new_text,
      );
      await Bun.write(file, updated);

      // Show the result, so that it does not have to be read
      const first = Math.max(1, found[0]! - 2);
      const size = new_text.split("\n").length + 4;
      const near = updated
        .split("\n")
        .slice(first - 1, first - 1 + size)
        .map((line, i) => `${first + i} ${line}`);
      return `${path} changed:\n${near.join("\n")}`;
    },
  });

  const createFile = defineTool({
    name: "create_file",
    description:
      "Create a new text file. It fails if it already " +
      "exists: to change one, use edit_file.",
    input: s.object({
      path: s.string("path from the root of the project"),
      content: s.string("complete content"),
    }),
    async run({ path, content }) {
      const file = Bun.file(space.path(path));
      if (existsSync(file.name!)) {
        throw new ToolError(`${path}: already exists`);
      }
      await Bun.write(file, content);
      const lines = content.split("\n").length;
      return `${path} created, ${lines} lines`;
    },
  });

  return [editFile, createFile];
}
