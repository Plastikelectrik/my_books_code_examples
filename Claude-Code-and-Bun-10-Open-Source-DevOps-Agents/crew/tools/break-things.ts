import { mkdtemp } from "node:fs/promises";
import { run } from "../kit/run";

/** Runs the steps, and writes a log like the one of a CI */
async function pipeline(
  steps: [string, string[]][],
  cwd: string,
) {
  const lines: string[] = [];
  const env = { CI: "1", NO_COLOR: "1" };
  for (const [name, command] of steps) {
    lines.push(`##[group]${name}`);
    const { code, out, err } = await run(command, {
      cwd,
      env,
    });
    const text = (out + err).replaceAll(cwd, "/work");
    lines.push(
      ...text.trimEnd().split("\n"),
      "##[endgroup]",
    );
    if (code !== 0) {
      lines.push(
        `##[error]Process completed with exit code ${code}.`,
      );
      break;
    }
  }
  return lines
    .map((l, i) => {
      const minute = String(i % 60).padStart(2, "0");
      return `2027-01-12T09:${minute}:07Z ${l}`;
    })
    .join("\n");
}

const TEST = `import { expect, test } from "bun:test";
import { total } from "./cart";
test("empty cart", () => expect(total([])).toBe(0));
test("adds the tax", () => expect(total([100])).toBe(121));`;
const CART = `const TAX = 0.21;
export const total = (prices: number[]) =>
  prices.reduce((a, b) => a + b, 0) * (1 + TAX);`;

async function project(files: Record<string, string>) {
  const root = await mkdtemp("/tmp/broken-");
  const all = {
    "package.json":
      '{ "name": "shop", "type": "module" }',
    "cart.ts": CART,
    "cart.test.ts": TEST,
    ...files,
  };
  for (const [path, text] of Object.entries(all)) {
    await Bun.write(`${root}/${path}`, text);
  }
  return root;
}
const install: [string, string[]] = [
  "bun install",
  ["bun", "install", "--frozen-lockfile"],
];
const test: [string, string[]] = [
  "bun test",
  ["bun", "test"],
];

const BROKEN = `${TEST}
import { sum } from "./cart";
sum([]);`;

export const samples = {
  // Somebody changed the tax, and forgot the test
  test: async () =>
    pipeline(
      [install, test],
      await project({
        "cart.ts": CART.replace("0.21", "0.2"),
      }),
    ),
  // The registry does not answer
  network: async () =>
    pipeline(
      [install, test],
      await project({
        "package.json": JSON.stringify({
          name: "shop",
          dependencies: { "left-pad": "1.3.0" },
        }),
        "bunfig.toml":
          '[install]\nregistry = "http://127.0.0.1:9/"\n',
      }),
    ),
  // A function that does not exist
  code: async () =>
    pipeline(
      [install, test],
      await project({
        "cart.test.ts": BROKEN,
      }),
    ),
};

if (import.meta.main) {
  for (const [name, make] of Object.entries(samples)) {
    await Bun.write(
      `samples/ci/${name}.log`,
      await make(),
    );
  }
}
