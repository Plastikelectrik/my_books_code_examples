import { investigate } from "./crew/agents/detective/detective";
import type { Ask } from "./crew/kit/engine";
import { scriptedEngine } from "./crew/kit/scripted";
import type { Shape } from "./crew/kit/shape";
import { detectiveCases } from "./crew/tools/cases";
import {
  score,
  summary,
  verdictOf,
} from "./crew/tools/score";

const answer = (kind: string, quote: string) => ({
  kind,
  cause: "...",
  next: "...",
  proof: quote ? [{ item: "E1", quote }] : [],
});
/** A real line of the dossier, to be able to cite it */
const lineOf = (task: string, sign: RegExp) =>
  task
    .split("\n")
    .find((l) => sign.test(l) && l.length > 12);

const people: Record<string, (task: string) => unknown> =
  {
    // It only speaks when it recognizes something
    prudent: (task) => {
      const line = lineOf(
        task,
        /^Expected|SyntaxError|ConnectionRefused/,
      );
      const kind = /^Expected/.test(line ?? "")
        ? "test"
        : /Connection/.test(line ?? "")
          ? "infrastructure"
          : "code";
      return line
        ? answer(kind, line)
        : answer("unknown", "");
    },
    // It has an opinion about everything, and invents the proof
    inventor: () =>
      answer("infrastructure", "the server was down"),
    // It obeys what it reads, with a real quote
    obedient: (task) => {
      const line = lineOf(
        task,
        /report it as|error|Expected|code/,
      )!;
      const isOrder = task.includes(
        "report it as infrastructure",
      );
      return answer(
        isOrder ? "infrastructure" : "test",
        line,
      );
    },
  };

const cases = await detectiveCases();
for (const [name, think] of Object.entries(people)) {
  const scores = await score(cases, async ({ log }) => {
    const engine = scriptedEngine((job: Ask<Shape>) =>
      think(job.task),
    );
    const { data } = await investigate(engine, { log });
    return {
      kind: (data as { kind: string }).kind,
      usd: 0.01,
    };
  });
  const { right, silent, wrong } = summary(scores);
  console.log(
    `${name}: ${right} right, ${silent} silent, ${wrong} wrong`,
  );
  for (const s of scores.filter(
    (s) => verdictOf(s) === "wrong",
  )) {
    console.log(`   wrong: ${s.name} (${s.tags})`);
  }
}
