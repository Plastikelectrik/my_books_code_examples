import {
  CITATION,
  RULES,
  createDossier,
} from "../../kit/dossier";
import type { Engine } from "../../kit/engine";
import {
  type Runbook,
  type Values,
  fill,
} from "./runbook";

const ROLE = `You receive an alert and a list of runbooks. Say
which one applies, if any, and with which values.

${RULES}

- A runbook applies only if its "when" describes this situation.
  If it is only similar, the answer is "none".
- "none" is a good answer. A person will take care of it. A
  wrong runbook makes an incident worse.
- Take the values from the evidence. Do not guess them.`;

export interface Choice {
  book: Runbook;
  values: Values;
  why: string;
}

export async function choose(
  engine: Engine,
  alert: string,
  books: Map<string, Runbook>,
): Promise<Choice | { none: string }> {
  const dossier = createDossier();
  dossier.add("the alert", alert);
  const menu = [...books.values()].map((b) => {
    const params = Object.entries(b.params ?? {}).map(
      ([name, p]) =>
        `    ${name}: ${p.about} (${p.allowed ?? p.pattern})`,
    );
    return [`- ${b.name}: ${b.when}`, ...params].join(
      "\n",
    );
  });
  const { value } = await engine.ask({
    role: ROLE,
    task: [
      "Runbooks:",
      ...menu,
      "",
      dossier.render(),
    ].join("\n"),
    shape: {
      type: "object",
      fields: {
        // The names of the menu, and no others
        runbook: {
          type: "string",
          enum: ["none", ...books.keys()],
        },
        values: {
          type: "array",
          items: {
            type: "object",
            fields: {
              name: { type: "string" },
              value: { type: "string" },
            },
          },
        },
        why: {
          type: "string",
          about: "one or two sentences",
        },
        proof: { type: "array", max: 3, items: CITATION },
      },
    },
  });
  const book = books.get(value.runbook);
  if (!book) return { none: value.why };
  const faults = dossier.unfounded(value.proof);
  if (faults.length > 0) {
    return {
      none: `Chosen without proof: ${faults.join("; ")}`,
    };
  }
  const values = Object.fromEntries(
    value.values.map((v) => [v.name, v.value]),
  );
  try {
    fill(book, values);
  } catch (error) {
    return {
      none: `${book.name}: ${(error as Error).message}`,
    };
  }
  return { book, values, why: value.why };
}
