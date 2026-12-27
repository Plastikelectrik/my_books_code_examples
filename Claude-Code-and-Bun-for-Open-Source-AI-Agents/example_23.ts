import { Glob } from "bun";
import { runAgent } from "./caretaker/src/agent/loop";
import { s } from "./caretaker/src/agent/schema";
import { defineTool } from "./caretaker/src/agent/tool";
import {
  fakeModel,
  lastResults,
  say,
  use,
  useAll,
} from "./caretaker/src/model/fake";

const list = defineTool({
  name: "list_files",
  description:
    "Lists the files of a folder of the project",
  input: s.object({
    folder: s.string("for example src/agent"),
  }),
  readOnly: true,
  run: async ({ folder }) =>
    (
      await Array.fromAsync(
        new Glob("*").scan(`caretaker/${folder}`),
      )
    )
      .sort()
      .join("\n"),
});
const count = defineTool({
  name: "count_lines",
  description: "Counts the lines of a file",
  input: s.object({
    path: s.string("path from the project"),
  }),
  readOnly: true,
  run: async ({ path }) => {
    const text = await Bun.file(
      `caretaker/${path}`,
    ).text();
    return `${path}: ${text.split("\n").length - 1}`;
  },
});

// Replace this with modelFromEnv() to use a real one
const model = fakeModel([
  use("list_files", { folder: "src/agent" }),
  (request) =>
    useAll(
      ...lastResults(request)
        .split("\n")
        .map((f): [string, unknown] => [
          "count_lines",
          { path: `src/agent/${f}` },
        ]),
    ),
  (request) => {
    const rows = lastResults(request).split("\n");
    const size = (row: string) =>
      Number(row.split(": ")[1]);
    const largest = rows.toSorted(
      (a, b) => size(b) - size(a),
    )[0]!;
    return say(
      `The longest file is ${largest.split(":")[0]}`,
    );
  },
]);

const result = await runAgent({
  model,
  system:
    "You answer questions about a project. Use the tools.",
  tools: [list, count],
  task: "Which file in src/agent is the longest?",
  onEvent(event) {
    if (event.type === "turn")
      console.log(`turn ${event.turn}`);
    if (event.type === "tool") {
      const { name, input } = event.call;
      console.log(`  ${name} ${JSON.stringify(input)}`);
    }
  },
});
console.log(result.text);
