import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { investigate } from "../agents/detective/detective";
import { clues, readLog } from "../agents/detective/log";
import {
  fingerprint,
  openMemory,
} from "../agents/detective/memory";
import { foolEngine } from "../kit/fool";
import { scriptedEngine } from "../kit/scripted";
import { samples } from "../tools/break-things";

const log = await samples.test();
const answer = {
  kind: "test",
  cause: "The tax is different",
  next: "Ask",
  proof: [{ item: "E1", quote: "Expected: 121" }],
};

test("finds the step that failed, and the line", () => {
  const step = readLog(log).find((s) => s.failed)!;
  expect(step.name).toBe("bun test");
  expect(clues(step).join()).toContain("Expected: 121");
});

test("prefers the first error to its consequences", () => {
  const noise = Array.from(
    { length: 200 },
    (_, i) => `line ${i}`,
  );
  noise[20] = "fatal error: cannot open config.yaml";
  for (let i = 100; i < 200; i += 10)
    noise[i] = "error: failed";
  const step = { name: "x", lines: noise, failed: true };
  expect(clues(step, 1, 2)[0]).toContain("config.yaml");
});

test("ignores the line that says nothing", () => {
  const lines = [
    "0 errors",
    "Process exited with code 1",
  ];
  expect(
    clues({ name: "x", lines, failed: true }),
  ).toEqual([]);
});

test("the same failure on another day is the same", () => {
  const monday = [
    "error at /home/a/x.ts:10 after 23ms (3f2a9bc)",
  ];
  const friday = [
    "error at /srv/b/y.ts:99 after 7ms (99aabbcc)",
  ];
  expect(fingerprint(monday)).toBe(fingerprint(friday));
  expect(fingerprint(["error: disk"])).not.toBe(
    fingerprint(monday),
  );
});

test("asks once for each failure", async () => {
  const memory = openMemory(new Database(":memory:"));
  const engine = scriptedEngine(answer);
  await investigate(engine, { log }, memory);
  const { text } = await investigate(
    engine,
    { log },
    memory,
  );
  expect(text).toContain("Seen 2 times");
});

test("does not remember what was not proved", async () => {
  const memory = openMemory(new Database(":memory:"));
  const lie = {
    ...answer,
    proof: [{ item: "E1", quote: "out of memory" }],
  };
  const engine = scriptedEngine(lie, answer);
  const first = await investigate(
    engine,
    { log },
    memory,
  );
  expect(first.text).toContain(
    "I could not establish the cause",
  );
  expect(first.text).toContain("Expected: 121");
  const second = await investigate(
    engine,
    { log },
    memory,
  );
  expect(second.text).toContain("The tax is different");
});

test("the secrets of the log are not sent", async () => {
  const engine = scriptedEngine(answer);
  const leaky = log.replace(
    "bun test v",
    "TOKEN=abc12345 bun test v",
  );
  const secrets = ["Expected"]; // absurd, but known
  await investigate(engine, { log: leaky, secrets });
  expect(engine.jobs[0]!.task).not.toMatch(
    /abc12345|Expected:/,
  );
});

test("a fool never accuses without proof", async () => {
  for (let seed = 0; seed < 300; seed++) {
    const { text, ok } = await investigate(
      foolEngine(seed),
      { log },
    );
    expect(ok).toBe(false);
    expect(text).toContain(
      "I could not establish the cause",
    );
  }
});
