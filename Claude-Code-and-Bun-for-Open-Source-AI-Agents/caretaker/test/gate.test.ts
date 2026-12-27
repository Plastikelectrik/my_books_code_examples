import { Database } from "bun:sqlite";
import { beforeEach, expect, test } from "bun:test";
import { runAgent } from "../src/agent/loop";
import { s } from "../src/agent/schema";
import { createStuckDetector } from "../src/agent/stuck";
import { defineTool } from "../src/agent/tool";
import {
  fakeModel,
  lastResults,
  say,
} from "../src/model/fake";
import {
  type Approvals,
  createApprovals,
} from "../src/safety/approvals";
import {
  Suspended,
  createGate,
} from "../src/safety/gate";
import {
  allow,
  ask,
  decide,
  deny,
} from "../src/safety/policy";

let approvals: Approvals;
let published: string[];
beforeEach(() => {
  approvals = createApprovals(new Database(":memory:"));
  published = [];
});

const comment = defineTool({
  name: "comment",
  description: "Publishes",
  input: s.object({ text: s.string("text") }),
  run({ text }) {
    published.push(text);
    return "published";
  },
});
const rules = [ask("it is public", "comment")];

/** Always the same call, as when a run is repeated */
const publish = (text: string) => {
  const model = fakeModel([
    {
      content: [
        {
          type: "tool_use",
          id: "c1",
          name: "comment",
          input: { text },
        },
      ],
      stopReason: "tool_use",
    },
    (request) => say(lastResults(request)),
  ]);
  return runAgent({
    model,
    system: "",
    tools: [comment],
    task: "go",
    beforeTool: createGate({
      run: "r1",
      rules,
      approvals,
    }),
  });
};

test("what no rule mentions is asked", () => {
  const call = {
    type: "tool_use",
    id: "",
    name: "new",
    input: {},
  };
  const result = decide(
    [allow("a"), deny("no", "b")],
    call as never,
    {
      tainted: false,
    },
  );
  expect(result.action).toBe("ask");
});

test("suspends, and continues when approved", async () => {
  await expect(publish("hello")).rejects.toThrow(
    Suspended,
  );
  await expect(publish("hello")).rejects.toThrow(
    Suspended,
  );
  expect(approvals.pending()).toHaveLength(1); // not two
  expect(published).toEqual([]);

  const id = approvals.pending()[0]!.id;
  expect(approvals.decide(id, "approved", "ada")).toBe(
    true,
  );
  expect((await publish("hello")).text).toBe("published");
  expect(published).toEqual(["hello"]);
});

test("an approval is valid only for its text", async () => {
  await expect(publish("hello")).rejects.toThrow(
    Suspended,
  );
  approvals.decide(1, "approved", "ada");
  await expect(publish("something else")).rejects.toThrow(
    "changed after it was approved",
  );
  expect(published).toEqual([]);
});

test("the model reads the note of a rejection", async () => {
  await expect(publish("hello")).rejects.toThrow(
    Suspended,
  );
  approvals.decide(1, "rejected", "ada", "too formal");
  expect((await publish("hello")).text).toBe(
    "Not allowed: a person refused it: too formal",
  );
});

test("only the first decision counts", async () => {
  await expect(publish("hello")).rejects.toThrow(
    Suspended,
  );
  expect(approvals.decide(1, "rejected", "ada")).toBe(
    true,
  );
  expect(approvals.decide(1, "approved", "bob")).toBe(
    false,
  );
  await publish("hello");
  expect(published).toEqual([]);
});

test("the gate also stops repetition", async () => {
  const gate = createGate({
    run: "r",
    rules: [allow("comment")],
    approvals,
    stuck: createStuckDetector({ warn: 2 }),
  });
  const call = {
    type: "tool_use" as const,
    id: "1",
    name: "comment",
    input: {},
  };
  const readOnly = { ...comment, readOnly: true };
  expect((await gate(call, readOnly)).allow).toBe(true);
  expect((await gate(call, readOnly)).allow).toBe(false);
});
