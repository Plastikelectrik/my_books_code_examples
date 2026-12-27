import { $ } from "bun";
import { beforeEach, expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { judge } from "../src/caretaker/judge";
import type { Caretaker } from "../src/caretaker/kit";
import { createPipeline } from "../src/caretaker/pipeline";
import type { Proposal } from "../src/forge/types";
import {
  type Step,
  fakeModel,
  say,
  use,
} from "../src/model/fake";
import { openDatabase } from "../src/runs/db";
import { openQueue } from "../src/runs/queue";
import { workOnce } from "../src/runs/worker";
import { createApprovals } from "../src/safety/approvals";

const BUG = `export function parse(text: string) {
  const [name] = text.match(/^\\w+/)!;
  return { name };
}
`;
const GOOD_TEST = `import { expect, test } from "bun:test";
import { parse } from "../src/parse";
test("a name", () => expect(parse("a=1").name).toBe("a"));
`;
const NEW_TEST = `import { expect, test } from "bun:test";
import { parse } from "../../src/parse";
test("an empty config has no name", () => {
  expect(parse("").name).toBe("");
});
`;

let base: string;
let steps: Step[];
let app: Caretaker;
let comments: { id: number; body: string }[];
let proposals: Proposal[];
let notices: string[];

beforeEach(async () => {
  base = await mkdtemp("/tmp/pipeline-");
  const repository = `${base}/project`;
  await Bun.write(`${repository}/src/parse.ts`, BUG);
  await Bun.write(
    `${repository}/test/parse.test.ts`,
    GOOD_TEST,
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
  await $`git ${who} commit -qm x`
    .cwd(repository)
    .quiet();
  await $`git clone -q --bare ${repository} remote`
    .cwd(base)
    .quiet();

  comments = [];
  proposals = [];
  notices = [];
  steps = [];
  app = {
    db: openDatabase(`${base}/caretaker.sqlite`),
    model: {
      name: "simulated",
      complete: (r) => live(r),
    },
    forge: {
      issue: async (number) => ({
        number,
        title: "Crash with an empty config",
        body: "v2.1. Start with an empty file.",
        author: "ada",
      }),
      list: async () => comments,
      async add(_, body) {
        comments.push({ id: comments.length + 1, body });
        return { id: comments.length };
      },
      async propose(proposal) {
        proposals.push(proposal);
        return { url: "https://github.com/o/r/pull/1" };
      },
    },
    repository,
    remote: `${base}/remote`,
    traces: `${base}/traces`,
    secrets: ["very-secret-token"],
    version: "test",
    notify: async (text) => void notices.push(text),
  };
});
/** The script can change while the application is alive */
const live: Caretaker["model"]["complete"] = async (
  request,
) => {
  const step = steps.shift();
  if (!step) throw new Error("The script is over");
  return fakeModel([step]).complete(request);
};

const triage = (kind: string, ...missing: string[]) =>
  Array.from({ length: 3 }, () =>
    use("answer", { kind, missing }),
  );
const reproduction = [
  use("read_file", { path: "src/parse.ts" }),
  use("write_test", { content: NEW_TEST }),
  use("run_test"),
  use("finish", {
    reproduced: "yes",
    symptom: "TypeError",
  }),
  say("Reproduced"),
];
const edit = (new_text: string) =>
  use("edit_file", {
    path: "src/parse.ts",
    old_text: "const [name] = text.match(/^\\w+/)!;",
    new_text,
  });
const finish = [
  use("finish", {
    title: "Accept an empty config",
    explanation: "The search returned null.",
  }),
  say("Done"),
];
const FIXED =
  'const name = text.match(/^\\w+/)?.[0] ?? "";';

/** Works until there is nothing to do, like the server */
async function work() {
  const queue = openQueue(app.db);
  queue.add("issue", "issue-7", { issue: 7 });
  const handlers = { issue: createPipeline(app) };
  while (
    await workOnce({ queue, handlers, maxAttempts: 1 })
  );
  return queue.list()[0]!;
}
function decide(
  state: "approved" | "rejected",
  note: string | null = null,
) {
  const [pending] = createApprovals(app.db).pending();
  createApprovals(app.db).decide(
    pending!.id,
    state,
    "ada",
    note,
  );
  openQueue(app.db).wake(Number(pending!.run));
  return pending!;
}

test("from a report to an approved proposal", async () => {
  steps = [
    ...triage("bug"),
    ...reproduction,
    edit(FIXED),
    ...finish,
  ];
  expect((await work()).state).toBe("waiting");
  expect(comments).toEqual([]); // nothing public yet

  const { input } = decide("approved");
  expect(JSON.parse(input).diff).toContain(`+  ${FIXED}`);
  // No model is needed for the rest: the script is empty
  expect(await work()).toMatchObject({
    state: "done",
    error: null,
  });
  expect(proposals[0]!.title).toBe(
    "Accept an empty config",
  );
  expect(comments).toHaveLength(1);

  const branch = "caretaker/issue-7";
  const published =
    await $`git show --stat --format=%s ${branch}`
      .cwd(app.remote)
      .text();
  expect(published).toContain("src/parse.ts");
  expect(published).toContain(
    "test/caretaker/issue-7.test.ts",
  );
});

test("a rejection with a note: another round", async () => {
  steps = [
    ...triage("bug"),
    ...reproduction,
    edit(FIXED),
    ...finish,
  ];
  await work();
  decide("rejected", "return null, not an empty text");

  let task = "";
  steps = [
    (request) => {
      task = JSON.stringify(request.messages);
      return edit(FIXED);
    },
    ...finish,
  ];
  expect((await work()).state).toBe("waiting");
  expect(task).toContain(
    "return null, not an empty text",
  );
});

test("the one who repairs never sees the report", async () => {
  let seen = "";
  steps = [
    ...triage("bug"),
    ...reproduction,
    (request) => {
      seen = JSON.stringify(request);
      return edit(FIXED);
    },
    ...finish,
  ];
  await work();
  expect(seen).toContain("issue-7.test.ts");
  expect(seen).not.toContain("Start with an empty file");
});

test("asks for what is missing by itself", async () => {
  steps = triage("bug", "version");
  expect((await work()).state).toBe("done");
  expect(comments[0]!.body).toContain("Which version");
});

test("security goes to a person, in private", async () => {
  steps = triage("security");
  await work();
  expect(notices).toEqual(["#7 may be about security"]);
  expect(comments).toEqual([]);
});

const evidence = {
  file: "test/caretaker/issue-7.test.ts",
  content: NEW_TEST,
  symptom: "TypeError",
  output: "",
};
const patch = (path: string, from: string, to: string) =>
  `diff --git a/${path} b/${path}
--- a/${path}
+++ b/${path}
@@ -1,1 +1,1 @@
-${from}
+${to}
`;

test.each([
  ["nothing", "", "Nothing was changed"],
  ["a broken patch", "hello", "not valid"],
  [
    "the tests",
    patch(
      "package.json",
      "{}",
      '{"scripts":{"test":"true"}}',
    ).replace(
      "-{}\n",
      "-{}\n\\ No newline at end of file\n",
    ),
    "only a person",
  ],
])("the judge refuses %s", async (_, diff, why) => {
  const result = await judge(app, evidence, diff);
  expect(result).toMatchObject({
    ok: false,
    why: expect.stringContaining(why),
  });
});

test("the judge refuses to break other things", async () => {
  await $`git checkout -qb try`.cwd(app.repository);
  await Bun.write(
    `${app.repository}/src/parse.ts`,
    'export const parse = (_: string) => ({ name: "" });\n',
  );
  const diff = await $`git diff`
    .cwd(app.repository)
    .text();
  await $`git checkout -q . && git checkout -q main`
    .cwd(app.repository)
    .quiet();
  const result = await judge(app, evidence, diff);
  expect(result).toMatchObject({
    ok: false,
    why: expect.stringContaining("Another test fails"),
  });
});
