import { Database } from "bun:sqlite";
import { beforeEach, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import { choose } from "../agents/operator/choose";
import {
  type Journal,
  execute,
  openJournal,
} from "../agents/operator/execute";
import {
  carryOut,
  propose,
} from "../agents/operator/operator";
import {
  type Runbook,
  type Step,
  fill,
  loadRunbooks,
  mistakes,
} from "../agents/operator/runbook";
import { foolEngine } from "../kit/fool";
import { openGate } from "../kit/gate";
import { scriptedEngine } from "../kit/scripted";
import { fakeOps } from "../tools/fake-ops";

const books = await loadRunbooks(
  `${import.meta.dir}/../runbooks`,
);
const book = books.get("rotate-logs")!;

test("the runbooks of the repository are correct", () => {
  for (const b of books.values())
    expect(mistakes(b)).toEqual([]);
});

const broken = (change: Partial<Runbook>) => ({
  ...book,
  ...change,
});
test.each([
  [
    "a free parameter",
    { params: { x: { about: "" } } },
    "needs",
  ],
  ["no steps", { steps: [] }, "no steps"],
  [
    "an unknown name",
    { steps: [{ name: "a", do: ["rm", "{path}"] }] },
    "{path} does not exist",
  ],
  [
    "no way back",
    {
      steps: [
        { name: "a", do: ["x"] },
        { name: "b", do: ["y"] },
      ],
    },
    'no "undo"',
  ],
])("refuses a runbook with %s", (_, change, why) => {
  expect(mistakes(broken(change)).join("; ")).toContain(
    why,
  );
});

test.each([
  [
    { service: "catalog", days: "7; reboot" },
    "days cannot be",
  ],
  [{ service: "catalog", days: "0" }, "days cannot be"],
  [
    { service: "payments", days: "7" },
    "service cannot be",
  ],
  [{ service: "catalog" }, "days is missing"],
  [
    { service: "web", days: "7", force: "yes" },
    "not a parameter",
  ],
])("refuses the values %p", (values, why) => {
  expect(() => fill(book, values as never)).toThrow(why);
});

const answer = {
  runbook: "rotate-logs",
  values: [
    { name: "service", value: "catalog" },
    { name: "days", value: "7" },
  ],
  why: "It is full",
  proof: [{ item: "E1", quote: "/var/log is 96% full" }],
};
const alert = "catalog: /var/log is 96% full";

test("saying that none applies is respected", async () => {
  const engine = scriptedEngine({
    ...answer,
    runbook: "none",
    why: "Memory",
  });
  expect(await choose(engine, alert, books)).toEqual({
    none: "Memory",
  });
});

let cwd: string;
let db: Database;
let journal: Journal;
beforeEach(async () => {
  cwd = await fakeOps(await mkdtemp("/tmp/ops-"));
  db = new Database(":memory:", { strict: true });
  journal = openJournal(db);
});
const logs = () =>
  readdirSync(`${cwd}/logs/catalog`).sort();
const steps = fill(book, {
  service: "catalog",
  days: "7",
});
const go = (job = "j", list: Step[] = steps) =>
  execute(job, list, journal, { cwd, pauseMs: 1 });

test("does all the steps, and verifies them", async () => {
  expect((await go()).result).toBe("completed");
  expect(logs()).toEqual(["today.log"]);
});

test("if it fails, everything stays as it was", async () => {
  const before = logs();
  await Bun.write(`${cwd}/broken-collector`, "");
  const { result, why } = await go();
  expect(result).toBe("undone");
  expect(why).toContain("does not answer");
  expect(logs()).toEqual(before);
});

test("if it cannot go back, it stops and says so", async () => {
  await Bun.write(`${cwd}/broken-collector`, "");
  const [first, ...rest] = steps as [Step, ...Step[]];
  const bad = [{ ...first, undo: ["false"] }, ...rest];
  const { result, why } = await go("j", bad);
  expect(result).toBe("stuck");
  expect(why).toContain("could not be undone");
});

test("a step left halfway is never repeated", async () => {
  // The machine was switched off during the second step
  const note = { name: "", output: "" };
  journal.write("j", { ...note, step: 0, state: "done" });
  journal.write("j", {
    ...note,
    step: 1,
    state: "doing",
  });
  const before = logs();
  expect((await go()).result).toBe("stuck");
  expect(logs()).toEqual(before);
});

test("what is approved is what is executed", async () => {
  const gate = openGate(db);
  await propose(
    scriptedEngine(answer),
    gate,
    books,
    alert,
  );
  const { id, summary } = gate.waiting()[0]!;
  expect(summary).toContain(
    "./ops/logs archive catalog 7",
  );
  expect(summary).toContain("(no way back)");
  const attempt = () =>
    carryOut(gate, journal, id, cwd, { pauseMs: 1 });
  await expect(attempt()).rejects.toThrow("not approved");
  gate.approve(id, "ada");
  expect((await attempt()).ok).toBe(true);
  await expect(attempt()).rejects.toThrow("is used");
});

test("a fool never runs anything", async () => {
  const gate = openGate(db);
  const before = logs();
  for (let seed = 0; seed < 300; seed++) {
    await propose(foolEngine(seed), gate, books, alert);
  }
  expect(gate.waiting()).toEqual([]);
  expect(logs()).toEqual(before);
});
