import type { Block, Message } from "../model/types";

/** An estimate: about four characters for each token */
export function estimateTokens(
  messages: Message[],
): number {
  let characters = 0;
  for (const { content } of messages) {
    for (const block of content) {
      characters += JSON.stringify(block).length;
    }
  }
  return Math.ceil(characters / 4);
}

export interface TrimOptions {
  /** Do nothing below this size */
  above: number;
  /** The latest results, which are never touched */
  keep?: number;
  /** Shorter results are not worth removing */
  minimum?: number;
}

const NOTE =
  "(old result removed. Call the tool again if needed)";

/** Replaces old, long results. Does not change its input */
export function trimResults(
  messages: Message[],
  { above, keep = 6, minimum = 400 }: TrimOptions,
): Message[] {
  if (estimateTokens(messages) <= above) return messages;
  let recent = 0;
  const trimmed: Message[] = [];
  for (const message of messages.toReversed()) {
    const content = message.content
      .toReversed()
      .map((block): Block => {
        if (block.type !== "tool_result") return block;
        recent++;
        const isOld = recent > keep;
        return isOld && block.content.length >= minimum
          ? { ...block, content: NOTE }
          : block;
      })
      .toReversed();
    trimmed.push({ ...message, content });
  }
  return trimmed.toReversed();
}
