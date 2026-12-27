import type { Engine } from "../../kit/engine";
import { redact } from "../../kit/redact";
import { type Commit, mustAppear } from "./commits";

export const KINDS = [
  "breaking",
  "new",
  "fixed",
  "other",
] as const;

const ROLE = `You write the notes of a version for the people
who USE the program. They have not seen the code.

- Say what they will notice, and what they have to do. Not how
  it was implemented.
- One note can group several commits about the same thing.
- Each note cites the hashes of its commits. Do not write
  anything that is not in them: no "various improvements", and
  no adjectives.
- Every feat, fix, perf, and breaking commit must appear. The
  others, only if a user would notice.
- For a breaking change, explain what to do before updating. If
  the commits do not say it, write "Ask the maintainers".`;

const SHAPE = {
  type: "object",
  fields: {
    notes: {
      type: "array",
      max: 40,
      items: {
        type: "object",
        fields: {
          kind: { type: "string", enum: KINDS },
          text: {
            type: "string",
            about: "one or two sentences",
          },
          commits: {
            type: "array",
            items: { type: "string" },
          },
        },
      },
    },
  },
} as const;

export interface Note {
  kind: (typeof KINDS)[number];
  text: string;
  commits: string[];
}

const EMPTY =
  /\b(various|several|minor|general) (improvements|fixes)\b/i;

export function problems(
  notes: Note[],
  commits: Commit[],
): string[] {
  const byHash = new Map(commits.map((c) => [c.hash, c]));
  const found: string[] = [];
  const cited = new Map<string, Note>();
  for (const note of notes) {
    const name = `"${note.text.slice(0, 40)}"`;
    if (note.commits.length === 0) {
      found.push(`${name} does not cite any commit`);
    }
    if (EMPTY.test(note.text))
      found.push(`${name} says nothing`);
    for (const hash of note.commits) {
      const commit = byHash.get(hash);
      if (!commit)
        found.push(`${name} cites ${hash}, not in here`);
      if (commit?.breaking && note.kind !== "breaking") {
        found.push(
          `${hash} breaks things, and ${name} hides it`,
        );
      }
      cited.set(hash, note);
    }
  }
  for (const c of commits.filter(mustAppear)) {
    if (!cited.has(c.hash)) {
      found.push(`${c.hash} is missing: ${c.title}`);
    }
  }
  return found;
}

export async function writeNotes(
  engine: Engine,
  commits: Commit[],
): Promise<{ notes: Note[]; faults: string[] }> {
  const list = commits.map((c) => {
    const mark = c.breaking ? " BREAKING" : "";
    const body = c.body
      ? `\n${c.body.slice(0, 1000)}`
      : "";
    return `[${c.hash}] ${c.type}${mark}: ${c.title}${body}`;
  });
  let task = redact(
    `The commits:\n\n${list.join("\n\n")}`,
  ).text;
  let last: { notes: Note[]; faults: string[] } | null =
    null;
  // A second opportunity, with the list of what is wrong
  for (let attempt = 1; attempt <= 2; attempt++) {
    const { value } = await engine.ask({
      role: ROLE,
      task,
      shape: SHAPE,
    });
    const faults = problems(value.notes, commits);
    last = { notes: value.notes, faults };
    if (faults.length === 0) break;
    const draft = JSON.stringify(value.notes);
    task += `\n\nYour draft: ${draft}\nA program found:
${faults.map((f) => `- ${f}`).join("\n")}\nCorrect only that.`;
  }
  return last!;
}

const TITLES = {
  breaking: "Before you update",
  new: "New",
  fixed: "Fixed",
  other: "Also",
};

export function render(
  version: string,
  notes: Note[],
): string {
  const sections = KINDS.flatMap((kind) => {
    const mine = notes.filter((n) => n.kind === kind);
    if (mine.length === 0) return [];
    const lines = mine.map(
      (n) => `- ${n.text} (${n.commits.join(", ")})`,
    );
    return [`### ${TITLES[kind]}\n\n${lines.join("\n")}`];
  });
  return [`## ${version}`, ...sections].join("\n\n");
}
