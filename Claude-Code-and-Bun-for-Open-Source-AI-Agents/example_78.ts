const FILE = 2_000;
const PROMPT = 3_000;

/** One turn for each batch of files. All is sent every time */
function run(files: number, perTurn: number) {
  let context = PROMPT;
  let read = 0;
  for (let left = files; ; left -= perTurn) {
    read += context;
    if (left <= 0) return { context, read };
    context += Math.min(left, perTurn) * FILE;
  }
}
const k = (n: number) =>
  `${Math.round(n / 1000)}k`.padStart(6);

const alone = run(40, 2);
const worker = run(10, 2);
const REPORT = 300;
// Two turns of the orchestrator: to divide and to conclude
const lead = PROMPT + (PROMPT + 4 * REPORT);

console.log("          tokens read   largest context");
console.log(
  "alone    ",
  k(alone.read),
  "      ",
  k(alone.context),
);
console.log(
  "4 workers",
  k(worker.read * 4 + lead),
  "      ",
  k(worker.context),
);
