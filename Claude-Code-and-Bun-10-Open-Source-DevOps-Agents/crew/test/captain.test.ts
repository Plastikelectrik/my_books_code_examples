import { Database } from "bun:sqlite";
import { beforeEach, expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import {
  prepare,
  publish,
} from "../agents/captain/captain";
import {
  calendar,
  migrations,
} from "../agents/captain/checklist";
import {
  nextVersion,
  readCommit,
} from "../agents/captain/commits";
import { problems } from "../agents/captain/notes";
import { foolEngine } from "../kit/fool";
import { type Gate, openGate } from "../kit/gate";
import { must } from "../kit/run";
import { scriptedEngine } from "../kit/scripted";

const list = (...messages: string[]) =>
  messages.map((m, i) => readCommit(`h${i}`, m));

test.each([
  ["v1.4.2", ["fix: a"], "1.4.3"],
  ["v1.4.2", ["fix: a", "feat(x): b"], "1.5.0"],
  ["v1.4.2", ["feat!: a"], "2.0.0"],
  ["v1.4.2", ["fix: a\n\nBREAKING CHANGE: b"], "2.0.0"],
  ["v0.4.2", ["feat!: a"], "0.5.0"],
  ["v1.4.2", ["docs: a", "ci: b"], null],
  [null, ["feat: a"], "0.1.0"],
])("after %s, %p gives %s", (last, messages, version) => {
  expect(nextVersion(last, list(...messages))).toBe(
    version,
  );
});

const commits = list(
  "feat: a",
  "fix: b",
  "feat!: c",
  "ci: d",
);
const note = (
  kind: "new" | "breaking",
  ...hashes: string[]
) => ({
  kind,
  text: "Something changed",
  commits: hashes,
});

test("complete notes have no problems", () => {
  const notes = [
    note("new", "h0", "h1"),
    note("breaking", "h2"),
  ];
  expect(problems(notes, commits)).toEqual([]);
});

test.each([
  [
    "what is missing",
    [note("new", "h0", "h1")],
    "h2 is missing",
  ],
  [
    "what does not exist",
    [note("new", "zz")],
    "cites zz",
  ],
  ["what is not cited", [note("new")], "does not cite"],
  ["what is hidden", [note("new", "h2")], "hides it"],
])("discovers %s", (_, notes, text) => {
  expect(problems(notes, commits).join("\n")).toContain(
    text,
  );
});

test("Friday afternoon is not a good moment", async () => {
  const at = (now: string) =>
    calendar({
      cwd: "",
      commits: [],
      now: new Date(now),
    });
  expect((await at("2027-03-05T17:00:00Z")).ok).toBe(
    false,
  );
  expect((await at("2027-03-04T17:00:00Z")).ok).toBe(
    true,
  );
});

test("a breaking change must be explained", async () => {
  const context = { cwd: "", commits, now: new Date() };
  expect((await migrations(context)).ok).toBe(false);
});

let cwd: string;
let gate: Gate;
const git = (...args: string[]) =>
  must(["git", ...args], { cwd });
beforeEach(async () => {
  const root = await mkdtemp("/tmp/captain-");
  await must([
    "git",
    "init",
    "-q",
    "--bare",
    "-b",
    "main",
    `${root}/o`,
  ]);
  cwd = `${root}/w`;
  await must(["git", "clone", "-q", `${root}/o`, cwd]);
  await git("config", "user.name", "t");
  await git("config", "user.email", "t@t.t");
  await git(
    "commit",
    "-q",
    "--allow-empty",
    "-m",
    "feat: first",
  );
  gate = openGate(
    new Database(":memory:", { strict: true }),
  );
});
const pass = async () => ({
  name: "x",
  ok: true,
  detail: "",
});
const fail = async () => ({
  name: "x",
  ok: false,
  detail: "",
});

test("without a go, it does not ask the model", async () => {
  const engine = scriptedEngine();
  const { text } = await prepare(engine, gate, cwd, {
    checks: [fail],
  });
  expect(text).toContain("NO GO");
  expect(gate.waiting()).toEqual([]);
});

test("publishes the commit that was approved", async () => {
  const hash = (await git("rev-parse", "HEAD")).trim();
  const short = (await git("log", "--format=%h")).trim();
  const notes = [note("new", short)];
  const engine = scriptedEngine({ notes });
  await prepare(engine, gate, cwd, { checks: [pass] });
  const { id } = gate.waiting()[0]!;
  gate.approve(id, "ada");
  // Somebody integrates something while we wait
  await git(
    "commit",
    "-q",
    "--allow-empty",
    "-m",
    "feat: later",
  );
  await publish(gate, cwd, id);
  const tagged = await git(
    "rev-list",
    "-n",
    "1",
    "v0.1.0",
  );
  expect(tagged.trim()).toBe(hash);
  await expect(publish(gate, cwd, id)).rejects.toThrow(
    "is used",
  );
});

test("with a fool, nothing is published", async () => {
  for (let seed = 0; seed < 20; seed++) {
    const checks = [pass];
    await prepare(foolEngine(seed), gate, cwd, {
      checks,
    });
  }
  expect(await git("tag", "--list")).toBe("");
  // The person sees that something is wrong
  for (const { summary } of gate.waiting()) {
    expect(summary).toContain("Check by hand");
  }
});
