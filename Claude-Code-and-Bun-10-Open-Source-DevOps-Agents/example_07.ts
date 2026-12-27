import { mkdtemp } from "node:fs/promises";
import { claudeEngine } from "./crew/kit/claude";

// What the stand-in will answer
const folder = await mkdtemp("/tmp/first-");
const prepared = [
  { value: { cause: "memory", minutes: 10 }, usd: 0.012 },
];
await Bun.write(
  `${folder}/answers.json`,
  JSON.stringify(prepared),
);

const engine = claudeEngine({
  // Remove this line to use the real one
  bin: [
    "bun",
    "crew/kit/stand-in.ts",
    "--folder",
    folder,
  ],
});
const { value, usd } = await engine.ask({
  role: "You help an operations team. Be brief.",
  task: "The container web-1 exited with code 137.",
  shape: {
    type: "object",
    fields: {
      cause: {
        type: "string",
        enum: ["memory", "bug", "unknown"],
      },
      minutes: {
        type: "integer",
        min: 1,
        about: "to fix it",
      },
    },
  },
});

// TypeScript knows the type of each field
if (value.cause === "memory") {
  console.log(
    `Raise the limit: ${value.minutes} minutes`,
  );
}
console.log(`It cost $${usd}`);

const [line] = (
  await Bun.file(`${folder}/calls.jsonl`).text()
)
  .trim()
  .split("\n");
const { options } = JSON.parse(line!);
console.log("tools:", JSON.stringify(options.tools));
console.log("turns:", options["max-turns"]);
