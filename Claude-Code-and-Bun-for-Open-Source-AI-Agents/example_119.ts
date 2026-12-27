import { mkdtemp } from "node:fs/promises";
import { runAgent } from "./caretaker/src/agent/loop";
import {
  fakeModel,
  say,
  use,
} from "./caretaker/src/model/fake";
import { openWorkspace } from "./caretaker/src/tools/workspace";
import { readTools } from "./caretaker/src/tools/read";
import { createTrace } from "./caretaker/src/trace/trace";
import { view } from "./caretaker/src/trace/view";

const root = await mkdtemp("/tmp/trace-");
await Bun.write(
  `${root}/src/tax.ts`,
  "export const TAX = 0.21;\n",
);
await Bun.write(
  `${root}/old/tax.ts`,
  "export const TAX = 0.18;\n",
);

const model = fakeModel([
  use("search", { text: "vat" }),
  use("search", { text: "TAX" }),
  use("read_file", { path: "old/tax.ts" }),
  say("The tax rate is 18%, in old/tax.ts."),
]);
const lines: string[] = [];
let clock = 0;
const trace = createTrace({
  write: (line) => lines.push(line),
  now: () => (clock += 400),
});
trace.save({
  type: "start",
  name: "question",
  version: "0.1.0",
});
const result = await runAgent({
  model: trace.model(model),
  tools: trace.tools(readTools(openWorkspace(root))),
  system: "Answer about this project.",
  task: "What is the tax rate?",
});
trace.save({ type: "end", ...result });

await Bun.write("/tmp/wrong.jsonl", lines.join("\n"));
const events = lines.map((line) => JSON.parse(line));
console.log(view(events, { input: 1, output: 5 }));
