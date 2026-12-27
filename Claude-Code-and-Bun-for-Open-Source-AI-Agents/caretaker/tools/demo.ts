import { $ } from "bun";
import { mkdtemp } from "node:fs/promises";
import type { Caretaker } from "../src/caretaker/kit";
import { createPipeline } from "../src/caretaker/pipeline";
import { fakeModel, say, use } from "../src/model/fake";
import { openDatabase } from "../src/runs/db";
import { openQueue } from "../src/runs/queue";
import { workOnce } from "../src/runs/worker";
import { createApprovals } from "../src/safety/approvals";
import { describe } from "../src/safety/describe";
import { readTrace, view } from "../src/trace/view";

const base = await mkdtemp("/tmp/demo-");
const repository = `${base}/project`;
await Bun.write(
  `${repository}/src/parse.ts`,
  `export function parse(text: string) {
  const [name] = text.match(/^\\w+/)!;
  return { name };
}
`,
);
await Bun.write(`${repository}/package.json`, "{}");
const who = [
  "-c",
  "user.name=t",
  "-c",
  "user.email=t@t.t",
];
await $`git init -q -b main && git add -A`
  .cwd(repository)
  .quiet();
await $`git ${who} commit -qm x`.cwd(repository).quiet();
await $`git clone -q --bare ${repository} remote`
  .cwd(base)
  .quiet();

const kind = use("answer", { kind: "bug", missing: [] });
const model = fakeModel([
  ...[kind, kind, kind],
  use("read_file", { path: "src/parse.ts" }),
  use("write_test", {
    content: `import { expect, test } from "bun:test";
import { parse } from "../../src/parse";
test("an empty config has no name", () => {
  expect(parse("").name).toBe("");
});
`,
  }),
  use("run_test"),
  use("finish", {
    reproduced: "yes",
    symptom: "TypeError",
  }),
  say("Reproduced"),
  use("edit_file", {
    path: "src/parse.ts",
    old_text: "const [name] = text.match(/^\\w+/)!;",
    new_text:
      'const name = text.match(/^\\w+/)?.[0] ?? "";',
  }),
  use("run_tests"),
  use("finish", {
    title: "Accept an empty config",
    explanation:
      "match returns null when there is no name.",
  }),
  say("Done"),
]);
const say2 = (title: string) =>
  console.log(`\n== ${title}`);
const app: Caretaker = {
  db: openDatabase(`${base}/caretaker.sqlite`),
  model,
  forge: {
    issue: async (number) => ({
      number,
      title: "Crash with an empty config",
      body: "v2.1. Start with an empty file.",
      author: "ada",
    }),
    list: async () => [],
    async add(_, body) {
      console.log(`comment: ${body.split("\n\n")[0]}`);
      return { id: 1 };
    },
    async propose({ title, branch }) {
      console.log(`proposal: ${title} (${branch})`);
      return { url: "https://github.com/o/r/pull/8" };
    },
  },
  repository,
  remote: `${base}/remote`,
  traces: `${base}/traces`,
  secrets: [],
  version: "demo",
  notify: async (text) => console.log(text),
};
const queue = openQueue(app.db);
const handlers = { issue: createPipeline(app) };
queue.add("issue", "issue-7", { issue: 7 });
await workOnce({ queue, handlers });

say2("The repair, turn by turn");
const repair = await readTrace(
  `${base}/traces/1-repair-1.jsonl`,
);
// The times would be different on each computer
console.log(view(repair).replace(/^ +[\d.]+s/gm, ""));

say2("What the person sees");
const [pending] = createApprovals(app.db).pending();
const text = describe(pending!);
console.log(text.slice(0, text.indexOf("\ntest:")));

say2("After the yes");
createApprovals(app.db).decide(
  pending!.id,
  "approved",
  "ada",
);
queue.wake(1);
await workOnce({ queue, handlers });
