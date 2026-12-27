// A toy: decide() has fixed rules. In a real agent,
// a language model takes its place.
import { $ } from "bun";
import { mkdtemp } from "node:fs/promises";

const dir = await mkdtemp("/tmp/toy-");
const file = `${dir}/total.ts`;
await Bun.write(
  file,
  `export const total = (prices: number[]) =>
  prices.reduce((sum, price) => sum + price);`,
);
await Bun.write(
  `${dir}/total.test.ts`,
  `import { expect, test } from "bun:test";
import { total } from "./total";
test("adds the prices", () => expect(total([2, 3])).toBe(5));
test("empty cart", () => expect(total([])).toBe(0));`,
);

type Action =
  | { tool: "test" }
  | { tool: "replace"; from: string; to: string }
  | { tool: "finish"; summary: string };

function decide(observation: string): Action {
  if (observation.includes("reduce of empty array")) {
    const from = "sum + price)";
    return {
      tool: "replace",
      from,
      to: "sum + price, 0)",
    };
  }
  if (observation.includes(" 0 fail")) {
    return {
      tool: "finish",
      summary: "An empty cart is now 0",
    };
  }
  return { tool: "test" };
}

let observation = "The task: make the tests pass";
for (let step = 1; step <= 6; step++) {
  const action = decide(observation);
  if (action.tool === "finish") {
    console.log(`${step}. done: ${action.summary}`);
    break;
  }
  if (action.tool === "test") {
    const run = await $`bun test ${dir}`
      .quiet()
      .nothrow();
    observation = run.stderr.toString();
    const error = observation.match(/Error: (.+)/)?.[1];
    console.log(
      `${step}. test: ${error ?? "everything passes"}`,
    );
  } else {
    const code = await Bun.file(file).text();
    await Bun.write(
      file,
      code.replace(action.from, action.to),
    );
    observation = "The file was changed";
    console.log(`${step}. edit: added "${action.to}"`);
  }
}
