import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { readDiff } from "../agents/reviewer/diff";
import { review } from "../agents/reviewer/reviewer";
import {
  risk,
  signals,
} from "../agents/reviewer/signals";
import { foolEngine } from "../kit/fool";
import { run } from "../kit/run";
import { scriptedEngine } from "../kit/scripted";

/** A diff made by Git, and not by us */
async function diffOf(
  path: string,
  before: string,
  after: string,
) {
  const root = await mkdtemp("/tmp/diff-");
  await Bun.write(`${root}/a/${path}`, before);
  await Bun.write(`${root}/b/${path}`, after);
  const { out } = await run(
    [
      "git",
      "diff",
      "--no-index",
      `a/${path}`,
      `b/${path}`,
    ],
    { cwd: root },
  );
  // "a/a/x" is what --no-index writes. We leave "a/x"
  return out
    .replaceAll("a/a/", "a/")
    .replaceAll("b/b/", "b/");
}

test("a removed SQL comment does not confuse it", async () => {
  const diff = await diffOf(
    "x.sql",
    "-- one\n-- two\nSELECT 1;\n",
    "-- one\nSELECT 1;\nSELECT 2;\n",
  );
  expect(diff).toContain("--- two"); // it looks like a header
  const [change] = readDiff(diff);
  const added = change!.lines.filter(
    (l) => l.kind === "+",
  );
  expect(added).toEqual([
    { kind: "+", at: 3, text: "SELECT 2;" },
  ]);
  expect(change).toMatchObject({ added: 1, removed: 1 });
});

test("every line has the number of the real file", async () => {
  const before = Array.from(
    { length: 60 },
    (_, i) => `line ${i}`,
  );
  const after = before
    .toSpliced(50, 1, "new", "newer")
    .toSpliced(5, 2);
  const diff = await diffOf(
    "a.txt",
    before.join("\n"),
    after.join("\n"),
  );
  for (const { at, text } of readDiff(diff)[0]!.lines) {
    if (at !== null) expect(after[at - 1]).toBe(text);
  }
});

const danger = await diffOf(
  "auth/login.ts",
  "a();\n",
  "a();\ntry { check(); } catch (e) {}\n",
);

test("the risk needs no model", () => {
  const found = signals(readDiff(danger));
  expect(found.map((s) => s.why)).toEqual([
    "touches identity or permissions",
    "hides an error",
  ]);
  expect(risk(found)).toBe("high");
});

test("a small safe change costs nothing", async () => {
  const diff = await diffOf(
    "README.md",
    "Hello\n",
    "Hello!\n",
  );
  const result = await review(scriptedEngine(), diff);
  expect(result.ok).toBe(true);
});

const problem = {
  path: "auth/login.ts",
  line: 2,
  copy: "try { check(); } catch (e) {}",
  severity: 5,
  what: "Anyone can enter if check() fails.",
};

test.each([
  ["another line", { line: 1 }],
  ["another file", { path: "auth/other.ts" }],
  ["a line that is not like that", { copy: "check();" }],
  ["an empty copy", { copy: " " }],
  ["something small", { severity: 2 }],
])("discards a comment about %s", async (_, change) => {
  const engine = scriptedEngine({
    problems: [{ ...problem, ...change }],
  });
  expect((await review(engine, danger)).comments).toEqual(
    [],
  );
});

test("the same line receives one comment", async () => {
  const engine = scriptedEngine({
    problems: [problem, problem],
  });
  const { comments, ok } = await review(engine, danger);
  expect(comments).toHaveLength(1);
  expect(ok).toBe(false);
});

test("with a fool, the risk does not go down", async () => {
  for (let seed = 0; seed < 300; seed++) {
    const result = await review(foolEngine(seed), danger);
    expect(result.text).toStartWith("## Risk: high");
    expect(result.comments).toEqual([]);
  }
});
