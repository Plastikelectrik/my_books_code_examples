import { requestAt } from "./caretaker/src/trace/rewind";
import { readTrace } from "./caretaker/src/trace/view";

const events = await readTrace("/tmp/wrong.jsonl");
const { messages } = requestAt(events, 3);
const last = messages.at(-1)!.content[0]!;
if (last.type !== "tool_result")
  throw new Error("unexpected");
console.log("It saw:\n" + last.content);

// The same moment, with a better tool
last.content = last.content
  .split("\n")
  .map(
    (l) =>
      l + (l.startsWith("old/") ? " (2019)" : " (2026)"),
  )
  .join("\n");
console.log("\nIt could see:\n" + last.content);
