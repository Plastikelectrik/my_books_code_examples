import { s } from "./caretaker/src/agent/schema";
import { ask } from "./caretaker/src/flow/ask";
import {
  fakeModel,
  use,
} from "./caretaker/src/model/fake";

const model = fakeModel([
  use("answer", {
    changes: ["Faster search", "Fix login"],
  }),
  use("answer", {
    text: "Search is faster. Login works.",
  }),
]);

const commits =
  "perf: index titles\nfix: login\nchore: typo";

// Step 1: from commits to changes that matter to a user
const { changes } = await ask(model, {
  system:
    "Extract what a user would notice. Omit the rest.",
  text: commits,
  answer: s.object({
    changes: s.list("changes", s.string("a change", 100)),
  }),
});

// Gate: with nothing to tell, there is no announcement
if (changes.length === 0)
  throw new Error("Nothing to announce");

// Step 2: from changes to text
const { text } = await ask(model, {
  system:
    "Write the announcement of a version. No adjectives.",
  text: changes.join("\n"),
  answer: s.object({ text: s.string("text", 600) }),
});
console.log(text);
