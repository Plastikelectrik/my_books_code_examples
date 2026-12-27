import { mkdtemp } from "node:fs/promises";

const folder = await mkdtemp("/tmp/durable-");
const src = `${import.meta.dir}/caretaker/src`;
await Bun.write(
  `${folder}/worker.ts`,
  `
import { runAgent } from "${src}/agent/loop";
import { s } from "${src}/agent/schema";
import { defineTool } from "${src}/agent/tool";
import { openDatabase } from "${src}/runs/db";
import { durableModel } from "${src}/runs/durable";
import { durableTools } from "${src}/runs/durable";
import { openJournal } from "${src}/runs/journal";

const journal = openJournal(openDatabase("runs.sqlite"), "r1");
const slow = {
  name: "slow",
  async complete({ messages }) {
    const turn = (messages.length + 1) / 2;
    await Bun.sleep(100); // it is thinking
    console.log("model", turn); // this is what is paid for
    const usage = {
      input: 1, output: 1, cacheRead: 0, cacheWrite: 0,
    };
    return turn < 6
      ? { stopReason: "tool_use", usage, content: [{
          type: "tool_use", id: "c" + turn, name: "read",
          input: { part: turn } }] }
      : { stopReason: "end_turn", usage,
          content: [{ type: "text", text: "finished" }] };
  },
};
const read = defineTool({
  name: "read", description: "reads",
  input: s.object({ part: s.integer("part", 1, 9) }),
  run: ({ part }) => "content " + part,
});
const result = await runAgent({
  model: durableModel(slow, journal), system: "", task: "go",
  tools: durableTools([read], journal),
});
console.log(result.text);
`,
);

const calls: string[] = [];
for (let life = 1; life <= 20; life++) {
  const child = Bun.spawn(["bun", "worker.ts"], {
    cwd: folder,
    stdout: "pipe",
  });
  // It is allowed to live for a moment, and it is killed
  let output = "";
  for await (const chunk of child.stdout) {
    output += new TextDecoder().decode(chunk);
    if (output.split("\n").length > 2)
      child.kill("SIGKILL");
  }
  const lines = output.trim().split("\n");
  calls.push(
    ...lines.filter((l) => l.startsWith("model")),
  );
  if (output.includes("finished")) {
    console.log("finished in life", life);
    break;
  }
}
console.log("paid:", calls.join(", "));
console.log(
  "turns repeated:",
  calls.length - new Set(calls).size,
);
