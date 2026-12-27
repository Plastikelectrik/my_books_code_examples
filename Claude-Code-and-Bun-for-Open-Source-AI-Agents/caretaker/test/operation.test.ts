import { expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import { fakeModel, say } from "../src/model/fake";
import { backup } from "../src/runs/backup";
import { createDaily } from "../src/runs/daily";
import { openDatabase } from "../src/runs/db";
import { openQueue } from "../src/runs/queue";
import { checkSandbox } from "../src/safety/selfcheck";

test("the walls are standing on this computer", async () => {
  await checkSandbox();
});

test("the daily limit starts again tomorrow", async () => {
  let now = Date.parse("2027-03-01T23:00:00Z");
  const db = openDatabase(":memory:");
  const daily = createDaily(db, {
    limit: 200,
    now: () => now,
  });
  const model = daily.model(
    fakeModel([say("a"), say("b")]),
  );
  const request = { system: "", messages: [] };

  await model.complete(request); // 100 + 10 * 5
  expect(daily.canStart()).toBe(true);
  await model.complete(request);
  expect(daily.spent()).toBe(300);
  expect(daily.canStart()).toBe(false);
  now += 2 * 3_600_000;
  expect(daily.canStart()).toBe(true);
});

test("copies a database that is in use", async () => {
  const folder = await mkdtemp("/tmp/backup-");
  const db = openDatabase(`${folder}/live.sqlite`);
  const queue = openQueue(db);
  const copies = `${folder}/copies`;
  let last = "";
  for (let day = 1; day <= 4; day++) {
    queue.add("issue", `${day}`, {});
    const now = new Date(Date.UTC(2027, 0, day));
    last = backup(`${folder}/live.sqlite`, copies, {
      keep: 2,
      now,
    });
  }
  expect(readdirSync(copies)).toHaveLength(2);
  // Restoring is opening the file
  expect(
    openQueue(openDatabase(last)).list(),
  ).toHaveLength(4);
});
