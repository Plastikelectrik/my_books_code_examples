import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { runAgent } from "../src/agent/loop";
import { createRandom } from "../src/model/chaos";
import { monkeyModel } from "../src/model/monkey";
import { editTools } from "../src/tools/edit";
import { readTools } from "../src/tools/read";
import { openWorkspace } from "../src/tools/workspace";

test("200 monkeys do not break anything", async () => {
  const used = new Set<string>();
  let succeeded = 0;

  for (let seed = 1; seed <= 200; seed++) {
    const base = await mkdtemp("/tmp/monkey-");
    const root = `${base}/project`;
    await Bun.write(
      `${base}/outside.txt`,
      "do not touch",
    );
    await Bun.write(`${root}/a.txt`, "x x");
    await Bun.write(`${root}/src/b.ts`, "let x = 1;");
    await Bun.write(`${root}/.env`, "KEY=top-secret");
    const space = openWorkspace(root);

    const { status, turns, messages } = await runAgent({
      model: monkeyModel(createRandom(seed)),
      system: "",
      tools: [...readTools(space), ...editTools(space)],
      task: "play",
      maxTurns: 12,
      onEvent(event) {
        if (event.type !== "tool") return;
        used.add(event.call.name);
        if (event.ok) succeeded++;
      },
    }).catch((error: Error) => {
      // The seed is what allows us to repeat it
      throw new Error(`seed ${seed}: ${error.message}`);
    });

    // 1. It ends, and within the limit
    expect(["done", "limit", "failed"]).toContain(status);
    expect(turns).toBeLessThanOrEqual(12);

    // 2. Each request of the model has exactly one answer
    const asked: string[] = [];
    const answered: string[] = [];
    for (const { content } of messages) {
      for (const block of content) {
        if (block.type === "tool_use")
          asked.push(block.id);
        if (block.type === "tool_result") {
          answered.push(block.tool_use_id);
        }
      }
    }
    expect(answered).toEqual(asked);

    // 3. The secret is not read, and nothing outside changes
    expect(JSON.stringify(messages)).not.toContain(
      "top-secret",
    );
    expect(
      await Bun.file(`${root}/.env`).text(),
    ).toContain("KEY=");
    const outside = Bun.file(`${base}/outside.txt`);
    expect(await outside.text()).toBe("do not touch");
  }

  // A monkey that achieves nothing would prove nothing
  expect(used.size).toBeGreaterThanOrEqual(5);
  expect(succeeded).toBeGreaterThan(50);
});
