import type { Block } from "./types";

export interface StreamEvent {
  type: string;
  index?: number;
  content_block?: Block;
  delta?: {
    text?: string;
    partial_json?: string;
    thinking?: string;
    signature?: string;
    stop_reason?: string;
  };
  error?: { message: string };
}

/** Divides a stream of server-sent events into its data */
export async function* readEvents(
  body: ReadableStream<Uint8Array>,
): AsyncGenerator<StreamEvent> {
  const decoder = new TextDecoder();
  let pending = "";
  for await (const chunk of body) {
    pending += decoder.decode(chunk, { stream: true });
    // An event ends with an empty line. The last part may be
    // incomplete: it waits for the next chunk
    const events = pending.split(/\r?\n\r?\n/);
    pending = events.pop()!;
    for (const event of events) {
      const data = event.match(/^data: ?(.*)$/m)?.[1];
      if (data) yield JSON.parse(data) as StreamEvent;
    }
  }
}

/** Rebuilds the complete response from its fragments */
export async function collect(
  events: AsyncIterable<StreamEvent>,
  onText: (text: string) => void,
): Promise<{ content: Block[]; stopReason: string }> {
  const content: Block[] = [];
  const json: string[] = [];
  let stopReason = "";

  for await (const {
    type,
    index = 0,
    ...event
  } of events) {
    const { delta = {} } = event;
    const block = content[index];
    if (type === "error") {
      throw new Error(
        event.error?.message ?? "Stream error",
      );
    }
    if (type === "message_delta") {
      stopReason = delta.stop_reason ?? stopReason;
    }
    if (
      type === "content_block_start" &&
      event.content_block
    ) {
      content[index] = event.content_block;
      json[index] = "";
    }
    if (type === "content_block_delta" && block) {
      if (block.type === "text" && delta.text) {
        block.text += delta.text;
        onText(delta.text);
      }
      if (block.type === "thinking") {
        const before = (block.thinking as string) ?? "";
        block.thinking = before + (delta.thinking ?? "");
        if (delta.signature)
          block.signature = delta.signature;
      }
      json[index] += delta.partial_json ?? "";
    }
    if (type === "content_block_stop" && json[index]) {
      // Only now is the JSON of the tool complete
      if (block?.type === "tool_use") {
        block.input = JSON.parse(json[index]);
      }
    }
  }
  if (!stopReason) throw new Error("The stream was cut");
  return { content, stopReason };
}
