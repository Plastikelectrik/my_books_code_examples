import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { createDossier, shorten } from "../kit/dossier";
import type { Engine } from "../kit/engine";
import { openGate } from "../kit/gate";
import { openLedger } from "../kit/ledger";
import { redact } from "../kit/redact";
import { must, run } from "../kit/run";

test("a strange branch is only a name", async () => {
  const name = "main; echo pwned";
  expect((await run(["echo", name])).out).toBe(
    `${name}\n`,
  );
});

test("stops the endless, and cuts the long", async () => {
  const slow = await run(["sleep", "10"], {
    timeoutMs: 50,
  });
  expect(slow.code).toBeNull();
  const long = await run(["yes"], {
    timeoutMs: 100,
    max: 100,
  });
  expect(long.out.length).toBeLessThan(120);
  await expect(must(["ls", "/nothing"])).rejects.toThrow(
    "/nothing",
  );
});

test.each([
  ["postgres://app:hunter22@db/x", "hunter22"],
  ['{"api_key": "abcdef123"}', "abcdef123"],
  ["DB_PASSWORD=correct-horse", "correct-horse"],
  [`Bearer ghp_${"a1".repeat(10)}`, "a1a1"],
  [
    "-----BEGIN RSA KEY-----\nabc\n-----END RSA KEY-----",
    "abc",
  ],
])("removes the secret of %s", (text, secret) => {
  const clean = redact(text);
  expect(clean.text).not.toContain(secret);
  expect(clean.count).toBe(1);
});

test("removes a known secret, and leaves the rest", () => {
  const { text } = redact("key plain-words, tokens: 12", [
    "plain-words",
  ]);
  expect(text).toBe("key [removed], tokens: 12");
});

test("the dossier never holds a secret", () => {
  const dossier = createDossier({
    secrets: ["blue-fish"],
  });
  dossier.add(
    "log",
    "using blue-fish and PASSWORD=red-fish",
  );
  expect(dossier.render()).not.toMatch(
    /blue-fish|red-fish/,
  );
});

test("a cut text says how much is missing", () => {
  const text = shorten(
    `START${"x".repeat(1000)}END`,
    100,
  );
  expect(text).toStartWith("START");
  expect(text).toEndWith("END");
  expect(text).toContain("908 characters less");
});

test("the ledger counts, and stops at the limit", async () => {
  let now = 1e12;
  const db = new Database(":memory:", { strict: true });
  const ledger = openLedger(db, () => now);
  const engine = {
    name: "e",
    ask: async () => ({
      value: {},
      usd: 0.6,
      turns: 1,
      ms: 1,
    }),
  } as unknown as Engine;
  const watched = ledger.watch(engine, "detective", 1);
  const job = {
    role: "",
    task: "",
    shape: { type: "object", fields: {} },
  } as const;
  await watched.ask(job);
  await watched.ask(job);
  await expect(watched.ask(job)).rejects.toThrow(
    "limit of $1",
  );
  expect(ledger.totals()).toEqual([
    { agent: "detective", runs: 2, failed: 0, usd: 1.2 },
  ]);
  now += 25 * 3_600_000;
  await watched.ask(job);
});

function gate() {
  let now = 1e12;
  const db = new Database(":memory:", { strict: true });
  return {
    ...openGate(db, { now: () => now }),
    later: (hours: number) => (now += hours * 3_600_000),
  };
}

test("an approval is for that content, and only once", () => {
  const g = gate();
  const { id } = g.propose("deploy", "Deploy v2", {
    version: 2,
  });
  expect(() => g.spend(id)).toThrow("not approved");
  expect(g.approve(id, "ada")).toBe(true);
  // Another content is another proposal
  const other = g.propose("deploy", "Deploy v3", {
    version: 3,
  });
  expect(other.state).toBe("waiting");
  expect(g.spend(id)).toEqual({ version: 2 });
  expect(() => g.spend(id)).toThrow("is used");
});

test("a yes expires, and a no is final", () => {
  const g = gate();
  const first = g.propose("a", "", 1).id;
  g.approve(first, "ada");
  g.later(25);
  expect(() => g.spend(first)).toThrow("expired");
  const second = g.propose("a", "", 2).id;
  expect(g.refuse(second, "ada")).toBe(true);
  expect(g.approve(second, "bob")).toBe(false);
});
