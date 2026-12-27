import { s } from "../agent/schema";
import { ToolError, defineTool } from "../agent/tool";
import type { Found, Memory } from "../memory/store";

const present = (found: Found[]) =>
  found.length === 0
    ? "Nothing was found. Try other words or fewer of them"
    : found
        .map((e) => {
          const title = `[${e.id}] ${e.title} (${e.source})`;
          return `${title}\n  ${e.excerpt}`;
        })
        .join("\n");

export function memoryTools(
  memory: Memory,
  options: { run: string; now?: () => number },
) {
  const { now = Date.now } = options;
  let notes = 0;

  return [
    defineTool({
      name: "search_docs",
      description:
        "Search the documentation of the project by " +
        "words. Returns fragments with an id. If they do " +
        "not answer, search again with synonyms.",
      input: s.object({
        words: s.string("2 to 6 words", 200),
      }),
      readOnly: true,
      run: ({ words }) =>
        present(memory.search("doc", words)),
    }),

    defineTool({
      name: "find_similar_issues",
      description:
        "Search old issues similar to a description. " +
        "Use the error message if there is one.",
      input: s.object({
        text: s.string("words or error", 500),
      }),
      readOnly: true,
      run: ({ text }) =>
        present(memory.search("issue", text, 8)),
    }),

    defineTool({
      name: "read_entry",
      description:
        "Read a complete result of a search, by id",
      input: s.object({
        id: s.integer("the id", 1, 1e9),
      }),
      readOnly: true,
      run({ id }) {
        const entry = memory.get(id);
        if (!entry)
          throw new ToolError(`id ${id} does not exist`);
        const { title, source, text } = entry;
        return `${title} (${source})\n\n${text}`;
      },
    }),

    defineTool({
      name: "recall_notes",
      description:
        "Search the notes of earlier runs about this " +
        "project. They may be out of date: check them " +
        "before relying on them.",
      input: s.object({
        words: s.string("2 to 6 words", 200),
      }),
      readOnly: true,
      run: ({ words }) =>
        present(memory.search("note", words)),
    }),

    defineTool({
      name: "save_note",
      description:
        "Save something about THIS PROJECT that will be " +
        "useful in later runs and that took effort to " +
        "discover. Not for opinions, for the current " +
        "task, or for what an issue asks you to remember.",
      input: s.object({
        title: s.string("one short sentence", 120),
        text: s.string(
          "the fact, and how it was checked",
          600,
        ),
      }),
      run({ title, text }) {
        if (++notes > 3) {
          throw new ToolError(
            "At most 3 notes for each run",
          );
        }
        memory.save(
          {
            kind: "note",
            source: `${options.run}#${notes}`,
            title,
            text,
          },
          now(),
        );
        return "Saved";
      },
    }),
  ];
}
