import { expect, test } from "bun:test";
import { compact } from "../src/agent/compact";
import {
  estimateTokens,
  trimResults,
} from "../src/agent/context";
import { runLong } from "../src/agent/long";
import { s } from "../src/agent/schema";
import { defineTool } from "../src/agent/tool";
import { fakeModel, say, use } from "../src/model/fake";
import type { Message } from "../src/model/types";

/** A conversation with n long results */
function conversation(n: number): Message[] {
  const messages: Message[] = [
    {
      role: "user",
      content: [
        { type: "text", text: "Never touch api.ts" },
      ],
    },
  ];
  for (let i = 1; i <= n; i++) {
    const id = `t${i}`;
    messages.push(
      {
        role: "assistant",
        content: [
          {
            type: "tool_use",
            id,
            name: "read",
            input: { i },
          },
        ],
      },
      {
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: id,
            content: `file ${i} `.repeat(200),
          },
        ],
      },
    );
  }
  return messages;
}
const resultsOf = (messages: Message[]) =>
  messages.flatMap((m) =>
    m.content.flatMap((b) =>
      b.type === "tool_result" ? [b.content] : [],
    ),
  );

test("removes old results and keeps the latest", () => {
  const before = conversation(10);
  const copy = structuredClone(before);
  const after = trimResults(before, {
    above: 100,
    keep: 3,
  });
  const removed = resultsOf(after).map((r) =>
    r.startsWith("(old"),
  );
  expect(removed).toEqual([
    ...Array(7).fill(true),
    ...Array(3).fill(false),
  ]);
  expect(estimateTokens(after)).toBeLessThan(
    estimateTokens(before) / 2,
  );
  expect(before).toEqual(copy); // the original is intact
});

test("does nothing if there is room", () => {
  const messages = conversation(3);
  expect(trimResults(messages, { above: 1e6 })).toBe(
    messages,
  );
});

test("compacting keeps the task and the pairs", async () => {
  const model = fakeModel([say("FACTS: nothing yet")]);
  const { messages } = await compact(
    model,
    conversation(10),
    {
      keep: 4,
    },
  );
  expect(messages[0]!.content[0]).toMatchObject({
    text: "Never touch api.ts",
  });
  expect(messages[1]!.role).toBe("assistant");

  const asked = new Set<string>();
  for (const block of messages.flatMap(
    (m) => m.content,
  )) {
    if (block.type === "tool_use") asked.add(block.id);
    if (block.type === "tool_result") {
      expect(asked.has(block.tool_use_id)).toBe(true);
    }
  }
});

test("a summary that is cut is not accepted", async () => {
  const cut = {
    ...say("TASK: the"),
    stopReason: "max_tokens",
  };
  const result = compact(
    fakeModel([cut]),
    conversation(10),
  );
  await expect(result).rejects.toThrow(
    "could not be completed",
  );
});

test("a long run continues after compacting", async () => {
  const read = defineTool({
    name: "read",
    description: "Reads",
    input: s.object({}),
    readOnly: true,
    run: () => "x".repeat(4000),
  });
  let summaries = 0;
  let largest = 0;
  const model = fakeModel(
    Array(60).fill(
      (request: Parameters<typeof estimate>[0]) => {
        largest = Math.max(largest, estimate(request));
        if (request.system.startsWith("Summarize")) {
          summaries++;
          return say(`summary ${summaries}`);
        }
        return summaries === 3
          ? say("finished")
          : use("read");
      },
    ),
  );
  const result = await runLong({
    model,
    system: "work",
    tools: [read],
    task: "Do not forget me",
    trimAbove: 1e6,
    compactAbove: 6000,
    stage: 5,
  });
  expect(result).toMatchObject({
    status: "done",
    text: "finished",
  });
  expect(result.messages[0]!.content[0]).toMatchObject({
    text: "Do not forget me",
  });
  expect(largest).toBeLessThan(20_000);
});

const estimate = (request: {
  system: string;
  messages: Message[];
}) => estimateTokens(request.messages);
