import { Database } from "bun:sqlite";
import { beforeEach, expect, test } from "bun:test";
import { runAgent } from "../src/agent/loop";
import { s } from "../src/agent/schema";
import { defineTool } from "../src/agent/tool";
import {
  type Step,
  fakeModel,
  say,
  use,
} from "../src/model/fake";
import {
  durableModel,
  durableTools,
} from "../src/runs/durable";
import {
  Diverged,
  Uncertain,
  openJournal,
} from "../src/runs/journal";
import {
  type Board,
  publishOnce,
} from "../src/runs/publish";
import { type Queue, openQueue } from "../src/runs/queue";
import { workOnce } from "../src/runs/worker";
import { createApprovals } from "../src/safety/approvals";
import { createGate } from "../src/safety/gate";
import { allow, ask } from "../src/safety/policy";

let db: Database;
let time: number;
let queue: Queue;
beforeEach(() => {
  db = new Database(":memory:", { strict: true });
  time = 1_000_000;
  queue = openQueue(db, {
    now: () => time,
    leaseMs: 1000,
  });
});

test("what is saved is not executed again", async () => {
  let times = 0;
  const work = async () => ++times;
  expect(
    await openJournal(db, "r").step("a", 1, work),
  ).toBe(1);
  expect(
    await openJournal(db, "r").step("a", 1, work),
  ).toBe(1);
  expect(
    await openJournal(db, "other").step("a", 1, work),
  ).toBe(2);
});

test("detects that the program has changed", async () => {
  const journal = openJournal(db, "r");
  await journal.step(
    "model:1",
    { system: "old" },
    async () => 1,
  );
  const again = journal.step(
    "model:1",
    { system: "new" },
    async () => 2,
  );
  await expect(again).rejects.toThrow(Diverged);
});

test("does not repeat what was left halfway", async () => {
  const journal = openJournal(db, "r");
  const die = async () => {
    throw new Error("power cut");
  };
  await expect(
    journal.step("a", 1, die, false),
  ).rejects.toThrow();
  const again = journal.step(
    "a",
    1,
    async () => 1,
    false,
  );
  await expect(again).rejects.toThrow(Uncertain);
});

/** A complete run, with an approval in the middle */
function handler(
  script: () => Step[],
  effects: string[],
) {
  const tool = (name: string) =>
    defineTool({
      name,
      description: name,
      input: s.object({}),
      run() {
        effects.push(name);
        return `${name} done`;
      },
    });
  return async () => {
    const journal = openJournal(db, "r1");
    const approvals = createApprovals(db);
    await runAgent({
      model: durableModel(fakeModel(script()), journal),
      system: "",
      task: "go",
      tools: durableTools(
        [
          tool("look"),
          tool("edit_file"),
          tool("comment"),
        ],
        journal,
        { repeat: ["edit_file"], once: ["comment"] },
      ),
      beforeTool: createGate({
        run: "r1",
        approvals,
        rules: [
          allow("look", "edit_file"),
          ask("public", "comment"),
        ],
      }),
    });
  };
}

test("waits for a person, and continues", async () => {
  const effects: string[] = [];
  const steps = [
    use("look"),
    use("edit_file"),
    use("comment"),
  ];
  let script: Step[] = steps;
  const handlers = {
    fix: handler(() => script, effects),
  };
  queue.add("fix", "issue-1", {});

  await workOnce({ queue, handlers });
  expect(queue.list()[0]!.state).toBe("waiting");
  expect(await workOnce({ queue, handlers })).toBe(false);
  expect(effects).toEqual(["look", "edit_file"]);

  createApprovals(db).decide(1, "approved", "ada");
  queue.wake(1);
  script = [say("ready")]; // the first three are saved
  await workOnce({ queue, handlers });
  expect(queue.list()[0]!.state).toBe("done");
  // "look" was not repeated. The edition was, on purpose
  expect(effects.slice(2)).toEqual([
    "edit_file",
    "comment",
  ]);
});

test("the same event does not create two jobs", () => {
  expect(queue.add("fix", "issue-1", {})).toBe(true);
  expect(queue.add("fix", "issue-1", {})).toBe(false);
});

test("another takes it when the lease expires", () => {
  queue.add("fix", "a", {});
  const first = queue.claim()!;
  expect(queue.claim()).toBeNull();
  time += 500;
  expect(queue.renew(1, first.lease)).toBe(true);
  time += 1001;
  const second = queue.claim()!;
  expect(second.job.attempts).toBe(2);
  // The first one wakes up, and nobody listens to it
  expect(queue.renew(1, first.lease)).toBe(false);
  expect(queue.done(1, first.lease)).toBe(false);
  expect(queue.done(1, second.lease)).toBe(true);
});

test("tries again with patience, and gives up", async () => {
  queue.add("fix", "a", {});
  const handlers = {
    fix: async () => {
      throw new Error("network");
    },
  };
  const run = () =>
    workOnce({ queue, handlers, maxAttempts: 2 });
  await run();
  expect(queue.list()[0]!.state).toBe("ready");
  expect(await run()).toBe(false); // it is not time yet
  time += 60_000;
  await run();
  expect(queue.list()[0]).toMatchObject({
    state: "failed",
    error: "network",
  });
});

test("publishes only once", async () => {
  const saved: { id: number; body: string }[] = [];
  const board: Board = {
    list: async () => saved,
    async add(_, body) {
      saved.push({ id: saved.length + 1, body });
      return { id: saved.length };
    },
  };
  const publish = () =>
    publishOnce(board, 1, "Thanks", "r1:c1");
  expect(await publish()).toEqual({ id: 1, isNew: true });
  expect(await publish()).toEqual({
    id: 1,
    isNew: false,
  });
  expect(saved).toHaveLength(1);
});
