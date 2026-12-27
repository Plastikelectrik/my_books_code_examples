// The "model" is a set of rules, so the result never changes
const reports = [
  { id: 12, text: "crash: cannot read config" },
  { id: 31, text: "login page is slow" },
];
const code = `// v2: was "cannot read config"
throw new Error("configuration unreadable");`;

const search = (words: string) =>
  reports.filter((r) =>
    words.split(" ").every((w) => r.text.includes(w)),
  );
const newReport = "crash: configuration unreadable";

// 1. A script: we decide everything
console.log(
  "script:  ",
  search(newReport).length,
  "found",
);

// 2. A workflow: we decide the order, the model judges
const judge = (candidates: typeof reports) =>
  candidates.length > 0 ? `duplicate` : "new";
console.log("workflow:", judge(search("configuration")));

// 3. An agent: the model decides the next step
type Step =
  | { use: "search"; words: string }
  | { use: "read_code" }
  | { use: "answer"; text: string };

function decide(seen: string[]): Step {
  const last = seen.at(-1);
  if (!last)
    return { use: "search", words: "configuration" };
  if (last === "nothing") return { use: "read_code" };
  const old = last.match(/was "(.+)"/)?.[1];
  if (old) return { use: "search", words: old };
  return { use: "answer", text: `duplicate of ${last}` };
}

const seen: string[] = [];
for (let turn = 1; turn <= 8; turn++) {
  const step = decide(seen);
  if (step.use === "answer") {
    console.log(
      `agent:    ${step.text}, in ${turn} turns`,
    );
    break;
  }
  if (step.use === "read_code") seen.push(code);
  if (step.use === "search") {
    const [first] = search(step.words);
    seen.push(first ? `#${first.id}` : "nothing");
  }
}
