import { Glob } from "bun";
import { s } from "../agent/schema";
import { ToolError, defineTool } from "../agent/tool";
import { type Workspace, checkPath } from "./workspace";

const MAX_FILE = 1_000_000; // bytes
const MAX_LINE = 300; // characters

/** Shortens a long line, and says it */
const short = (line: string) => {
  const rest = line.length - MAX_LINE;
  return rest > 0
    ? `${line.slice(0, MAX_LINE)}… (+${rest})`
    : line;
};

async function* textFiles(
  space: Workspace,
  pattern: string,
) {
  checkPath(pattern);
  const glob = new Glob(pattern);
  const files = await Array.fromAsync(
    glob.scan({ cwd: space.root, dot: true }),
  );
  for (const path of files.sort()) {
    const real = visiblePath(space, path);
    if (!real) continue;
    const file = Bun.file(real);
    if (file.size <= MAX_FILE) yield { path, file };
  }
}

/** A pattern such as "../*" also tries to leave */
function visiblePath(space: Workspace, path: string) {
  try {
    return space.path(path);
  } catch (error) {
    if (error instanceof ToolError) return null;
    throw error;
  }
}

export function readTools(space: Workspace) {
  const listFiles = defineTool({
    name: "list_files",
    description:
      "List the files of the project that match a pattern, " +
      "with their size in lines. Start here in a project " +
      "that you do not know.",
    input: s.object({
      pattern: s.string('for example "src/**/*.ts"'),
    }),
    readOnly: true,
    async run({ pattern }) {
      const rows: string[] = [];
      let more = 0;
      for await (const { path, file } of textFiles(
        space,
        pattern,
      )) {
        if (rows.length === 200) {
          more++;
          continue;
        }
        const lines = (await file.text()).split(
          "\n",
        ).length;
        rows.push(`${path} (${lines})`);
      }
      if (rows.length === 0)
        return `No file matches ${pattern}`;
      if (more > 0) {
        rows.push(
          `... and ${more} more. Use a narrower pattern`,
        );
      }
      return rows.join("\n");
    },
  });

  const search = defineTool({
    name: "search",
    description:
      "Search for an exact text in the files. Returns path, " +
      "line number, and line. Use it to find where a thing " +
      "is defined or used, before reading complete files.",
    input: s.object({
      text: s.string("exact text, case sensitive", 200),
      pattern: s.optional(
        s.string('files to look in, by default "**/*"'),
      ),
    }),
    readOnly: true,
    async run({ text, pattern = "**/*" }) {
      if (!text)
        throw new ToolError("text: must not be empty");
      const rows: string[] = [];
      let total = 0;
      for await (const { path, file } of textFiles(
        space,
        pattern,
      )) {
        const content = await file.text();
        if (!content.includes(text)) continue;
        for (const [i, line] of content
          .split("\n")
          .entries()) {
          if (!line.includes(text)) continue;
          total++;
          if (rows.length < 50) {
            rows.push(
              `${path}:${i + 1}: ${short(line.trim())}`,
            );
          }
        }
      }
      if (total === 0) return `"${text}" was not found`;
      if (total > 50)
        rows.push(`(50 of ${total} results)`);
      return rows.join("\n");
    },
  });

  const readFile = defineTool({
    name: "read_file",
    description:
      "Read a part of a text file, with line numbers. " +
      "Without from, it begins at line 1. Returns at most " +
      "200 lines, and says how many there are.",
    input: s.object({
      path: s.string("path from the root of the project"),
      from: s.optional(
        s.integer("first line", 1, 1_000_000),
      ),
      lines: s.optional(s.integer("how many", 1, 200)),
    }),
    readOnly: true,
    async run({ path, from = 1, lines = 200 }) {
      const file = Bun.file(space.path(path));
      if (!(await file.exists())) {
        const name = path.split("/").at(-1)!;
        const near = await Array.fromAsync(
          textFiles(space, `**/${name}`),
        );
        const hint = near.map((f) => f.path).slice(0, 5);
        throw new ToolError(
          `${path}: does not exist.` +
            (hint.length
              ? ` Did you mean ${hint.join(", ")}?`
              : ""),
        );
      }
      if (file.size > MAX_FILE) {
        throw new ToolError(
          `${path}: is too large. Use search`,
        );
      }
      const text = await file.text();
      if (text.includes("\0")) {
        throw new ToolError(
          `${path}: is not a text file`,
        );
      }
      const all = text.split("\n");
      const part = all.slice(from - 1, from - 1 + lines);
      if (part.length === 0) {
        throw new ToolError(
          `${path}: has only ${all.length} lines`,
        );
      }
      const last = from + part.length - 1;
      const width = String(last).length;
      const body = part.map(
        (line, i) =>
          `${String(from + i).padStart(width)} ${short(line)}`,
      );
      const range = `${from}-${last} of ${all.length}`;
      const title = `${path}, lines ${range}`;
      return [title, ...body].join("\n");
    },
  });

  return [listFiles, search, readFile];
}
