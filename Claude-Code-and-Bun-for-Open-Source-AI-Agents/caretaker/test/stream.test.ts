import { expect, test } from "bun:test";
import { collect, readEvents } from "../src/model/stream";

const EVENTS = [
  { type: "message_start" },
  {
    type: "content_block_start",
    index: 0,
    content_block: { type: "text", text: "" },
  },
  {
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "Reviso el " },
  },
  {
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "código 🔍" },
  },
  { type: "content_block_stop", index: 0 },
  {
    type: "content_block_start",
    index: 1,
    content_block: {
      type: "tool_use",
      id: "t1",
      name: "read_file",
      input: {},
    },
  },
  ...['{"pa', 'th": "sr', 'c/añ.ts"}'].map(
    (partial_json) => ({
      type: "content_block_delta",
      index: 1,
      delta: { type: "input_json_delta", partial_json },
    }),
  ),
  { type: "content_block_stop", index: 1 },
  {
    type: "message_delta",
    delta: { stop_reason: "tool_use" },
  },
];

function byteByByte(events: object[]) {
  const text = events
    .map(
      (e) => `event: x\ndata: ${JSON.stringify(e)}\n\n`,
    )
    .join("");
  const bytes = new TextEncoder().encode(text);
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const byte of bytes) {
        controller.enqueue(new Uint8Array([byte]));
      }
      controller.close();
    },
  });
}

test("rebuilds text and tools from single bytes", async () => {
  let shown = "";
  const stream = readEvents(byteByByte(EVENTS));
  const result = await collect(
    stream,
    (t) => (shown += t),
  );
  expect(shown).toBe("Reviso el código 🔍");
  expect(result.stopReason).toBe("tool_use");
  expect(result.content[1]).toMatchObject({
    name: "read_file",
    input: { path: "src/añ.ts" },
  });
});

test("a stream that is cut is an error", async () => {
  const cut = readEvents(byteByByte(EVENTS.slice(0, 4)));
  const result = collect(cut, () => {});
  await expect(result).rejects.toThrow("was cut");
});
