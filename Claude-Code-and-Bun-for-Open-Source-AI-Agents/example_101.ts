import { Database } from "bun:sqlite";
import { runAgent } from "./caretaker/src/agent/loop";
import {
  chaosModel,
  createRandom,
} from "./caretaker/src/model/chaos";
import type { Model } from "./caretaker/src/model/types";
import { durableModel } from "./caretaker/src/runs/durable";
import { openJournal } from "./caretaker/src/runs/journal";
import { openQueue } from "./caretaker/src/runs/queue";
import { workOnce } from "./caretaker/src/runs/worker";

// Five turns of thinking, and an answer
let calls = 0;
const model: Model = {
  name: "m",
  async complete({ messages }) {
    calls++;
    const usage = {
      input: 1,
      output: 1,
      cacheRead: 0,
      cacheWrite: 0,
    };
    const content = [
      { type: "text" as const, text: "..." },
    ];
    const isLast = messages.length > 5;
    const stopReason = isLast ? "end_turn" : "pause_turn";
    return { content, stopReason, usage };
  },
};
const db = new Database(":memory:", { strict: true });
let now = 0;
const queue = openQueue(db, { now: () => now });
for (let i = 1; i <= 20; i++)
  queue.add("fix", `${i}`, {});

const random = createRandom(4817);
const bad = chaosModel(model, random, { error: 0.33 });
const handlers = {
  fix: async (job: { id: number }) => {
    const journal = openJournal(db, `run-${job.id}`);
    await runAgent({
      model: durableModel(bad, journal),
      system: "",
      tools: [],
      task: "go",
    });
  },
};
let attempts = 0;
while (queue.list().some((j) => j.state === "ready")) {
  const options = { queue, handlers, maxAttempts: 20 };
  const worked = await workOnce({
    ...options,
    random: random.next,
  });
  if (worked) attempts++;
  else now += 60_000; // time goes by quickly here
}
const states = queue.list().map((j) => j.state);
console.log(
  states.filter((s) => s === "done").length,
  "of 20 done",
);
console.log(attempts, "attempts,", calls, "useful calls");
