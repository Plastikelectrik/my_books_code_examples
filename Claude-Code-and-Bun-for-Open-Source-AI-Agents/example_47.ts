import { runAgent } from "./caretaker/src/agent/loop";
import { s } from "./caretaker/src/agent/schema";
import { defineTool } from "./caretaker/src/agent/tool";
import {
  fakeModel,
  lastResults,
  say,
  use,
} from "./caretaker/src/model/fake";

const MAX = 6;
let turn = 0;
const explore = defineTool({
  name: "explore",
  description: "Looks at one more file",
  input: s.object({}),
  readOnly: true,
  run() {
    const left = MAX - turn;
    const warning =
      left <= 2
        ? `\n(${left} turns left. Finish with what you know)`
        : "";
    return `nothing interesting${warning}`;
  },
});

const model = fakeModel(
  Array(MAX).fill(
    (request: Parameters<typeof lastResults>[0]) =>
      lastResults(request).includes("Finish with")
        ? say(
            "I looked at 4 files. The cause is not in them.",
          )
        : use("explore"),
  ),
);
const result = await runAgent({
  model,
  system: "Look for the cause.",
  tools: [explore],
  task: "Why does it fail?",
  maxTurns: MAX,
  onEvent: (e) => e.type === "turn" && (turn = e.turn),
});
console.log(result.status, "in", result.turns, "turns");
console.log(result.text);
