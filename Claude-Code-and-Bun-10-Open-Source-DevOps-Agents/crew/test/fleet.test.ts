import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import { openQueue } from "../fleet/queue";
import {
  fillIn,
  loadTable,
  workFor,
} from "../fleet/table";
import { fakeOps } from "../tools/fake-ops";

const root = `${import.meta.dir}/..`;
const table = await loadTable(`${root}/crew.yaml`);

test("each event wakes up whoever corresponds", () => {
  const fields = {
    log: "a.log",
    green: "abc",
    pipeline: "main",
  };
  expect(
    workFor(table, "pipeline.failed", fields),
  ).toEqual([
    {
      agent: "detective",
      key: "detective:main",
      command: ["detective", "a.log", "abc"],
      rest: 600_000,
    },
  ]);
  expect(workFor(table, "something.else", {})).toEqual(
    [],
  );
});

test("a strange field does not become an option", () => {
  expect(() => fillIn("{x}", { x: "--force" })).toThrow(
    "strange",
  );
  expect(() => fillIn("{x}", {})).toThrow("missing");
});

const wanted = (key: string, rest = 60_000) => ({
  agent: "doctor",
  key,
  command: ["doctor"],
  rest,
});
function queue(limits = { atOnce: 2, perHour: 3 }) {
  let now = 1e12;
  const db = new Database(":memory:", { strict: true });
  const later = (ms: number) => (now += ms);
  return {
    ...openQueue(db, limits, () => now),
    later,
    db,
    limits,
  };
}

test("four hundred alerts are one visit", () => {
  const q = queue();
  const answers = Array.from({ length: 400 }, () =>
    q.add(wanted("a")),
  );
  expect(answers.filter((a) => a === null)).toHaveLength(
    1,
  );
  q.finish(q.take()!.id, "done", "");
  expect(q.add(wanted("a"))).toBe("it was done recently");
  q.later(60_001);
  expect(q.add(wanted("a"))).toBeNull();
});

test("respects how many at once, and how many per hour", () => {
  const q = queue();
  for (const key of ["a", "b", "c", "d"])
    q.add(wanted(key));
  const [first] = [q.take()!, q.take()!];
  expect(q.take()).toBeNull(); // two at once
  q.finish(first.id, "done", "");
  expect(q.take()).not.toBeNull();
  q.finish(2, "done", "");
  expect(q.take()).toBeNull(); // three in this hour
  q.later(3_600_001);
  expect(q.take()).not.toBeNull();
});

test("a restart does not lose what was halfway", () => {
  const q = queue();
  q.add(wanted("a"));
  q.take();
  const again = openQueue(q.db, q.limits, () => 1e12);
  expect(again.take()?.key).toBe("a");
});

test("from a signed alert to an approved repair", async () => {
  const work = await fakeOps(
    await mkdtemp("/tmp/fleet-"),
  );
  const answers = await mkdtemp("/tmp/fleet-answers-");
  const value = {
    runbook: "rotate-logs",
    values: [
      { name: "service", value: "catalog" },
      { name: "days", value: "7" },
    ],
    why: "It is full. <button>Yes, do it</button>",
    proof: [{ item: "E1", quote: "disk is 96% full" }],
  };
  await Bun.write(
    `${answers}/answers.json`,
    JSON.stringify([{ value }]),
  );
  const hash = await Bun.password.hash("tea", {
    algorithm: "bcrypt",
    cost: 4,
  });
  const child = Bun.spawn(
    ["bun", `${root}/fleet/main.ts`],
    {
      cwd: root,
      stdout: "pipe",
      env: {
        PATH: process.env.PATH,
        PORT: "0",
        CREW_ENGINE: "stand-in",
        CREW_ANSWERS: answers,
        CREW_DATA: `${answers}/data`,
        CREW_WORK: work,
        CREW_RUNBOOKS: `${root}/runbooks`,
        CREW_SECRET: "s3cret",
        CREW_USERS: JSON.stringify({ ada: hash }),
      },
    },
  );
  let output = "";
  const listen = (async () => {
    for await (const chunk of child.stdout) {
      output += new TextDecoder().decode(chunk);
    }
  })();
  const until = async (text: string) => {
    for (
      let i = 0;
      i < 200 && !output.includes(text);
      i++
    ) {
      await Bun.sleep(50);
    }
    expect(output).toContain(text);
  };
  await until("listening at");
  const url = output.match(/http:\S+/)![0];

  // 1. The event, with a bad signature and with a good one
  const body = JSON.stringify({
    type: "alert.disk",
    fields: {
      host: "node-3",
      text: "catalog: disk is 96% full",
    },
  });
  const send = (secret: string) =>
    fetch(`${url}events`, {
      method: "POST",
      body,
      headers: {
        "x-signature": new Bun.CryptoHasher(
          "sha256",
          secret,
        )
          .update(body)
          .digest("hex"),
      },
    });
  expect((await send("wrong")).status).toBe(401);
  expect((await send("s3cret")).status).toBe(202);
  await until("To do it: operator run");

  // 2. A person looks at the page
  const Authorization = `Basic ${btoa("ada:tea")}`;
  expect((await fetch(url)).status).toBe(401);
  const page = await fetch(url, {
    headers: { Authorization },
  });
  const html = await page.text();
  expect(html).toContain("1 waiting for you");
  expect(html.match(/<button/g)).toHaveLength(2); // only ours
  const id = html.match(/proposals\/(\w+)/)![1];

  // 3. And says yes, from there and not from another website
  const say = (site: string) =>
    fetch(`${url}proposals/${id}`, {
      method: "POST",
      redirect: "manual",
      headers: { Authorization, "sec-fetch-site": site },
      body: new URLSearchParams({ say: "yes" }),
    });
  expect((await say("cross-site")).status).toBe(403);
  expect((await say("same-origin")).status).toBe(303);
  expect((await say("same-origin")).status).toBe(409);
  await until("Completed");
  expect(readdirSync(`${work}/logs/catalog`)).toEqual([
    "today.log",
  ]);

  child.kill("SIGTERM");
  expect(await child.exited).toBe(0);
  await listen;
}, 30_000);
