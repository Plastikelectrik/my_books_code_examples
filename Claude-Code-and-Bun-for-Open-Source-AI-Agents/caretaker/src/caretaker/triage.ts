import { type Infer, s } from "../agent/schema";
import { ask } from "../flow/ask";
import { vote } from "../flow/vote";
import type { Model } from "../model/types";
import { RULES, wrap } from "../safety/untrusted";

export interface Issue {
  number: number;
  title: string;
  body: string;
  author: string;
}

export const KINDS = [
  "bug",
  "question",
  "idea",
  "security",
  "spam",
  "unclear",
] as const;

const FORM = s.object({
  kind: s.oneOf(
    "bug: does not do what it should. question: asks how to " +
      "do something. idea: asks for something new. " +
      "security: could harm users. unclear: not enough data",
    KINDS,
  ),
  missing: s.list(
    "what is needed to reproduce it and is not in the text",
    s.oneOf("item", [
      "version",
      "steps",
      "error",
      "example",
    ]),
  ),
});

export interface Triage {
  kind: (typeof KINDS)[number];
  missing: Infer<typeof FORM>["missing"];
  /** A person must confirm it */
  doubtful: boolean;
}

const SYSTEM = `You classify the reports of an open source
project.\n\n${RULES}`;

/** What two readers look at in a different way */
const VIEWS = [
  "Read the report as the person who wrote it.",
  "Read the report as the person who will have to solve it.",
  "Look for a reason why the most obvious category is wrong.",
];

export async function triage(
  model: Model,
  issue: Issue,
  signal?: AbortSignal,
): Promise<Triage> {
  const text = wrap({
    source: `issue #${issue.number}`,
    // Nobody needs more to classify it, and it limits the cost
    text: `${issue.title}\n\n${issue.body}`.slice(
      0,
      20_000,
    ),
  });
  const forms: Infer<typeof FORM>[] = [];
  const ballot = await vote(
    VIEWS.map((view) => async () => {
      const form = await ask(model, {
        system: `${SYSTEM}\n\n${view}`,
        text,
        answer: FORM,
        signal,
      });
      forms.push(form);
      return form.kind;
    }),
  );
  signal?.throwIfAborted();
  if (forms.length === 0)
    throw new Error("Nobody could classify");

  // One suspicion of security is enough, although it loses
  if (ballot.count.has("security")) {
    return {
      kind: "security",
      missing: [],
      doubtful: true,
    };
  }
  const kind = ballot.winner ?? "unclear";
  // Something is missing if most of those who agree say so
  const agreed = forms.filter((f) => f.kind === kind);
  const missing = FORM.shape.missing;
  const all = new Set(agreed.flatMap((f) => f.missing));
  const most = [...all].filter(
    (item) =>
      agreed.filter((f) => f.missing.includes(item))
        .length *
        2 >
      agreed.length,
  );
  const parsed = missing.parse(most);
  return {
    kind,
    missing: parsed.ok ? parsed.value : [],
    doubtful: ballot.agreement < 1,
  };
}
