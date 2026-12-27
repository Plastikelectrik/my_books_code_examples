import { mkdtemp } from "node:fs/promises";
import { must } from "../kit/run";

/** A project whose tests depend on their order */
export async function flakyShop(): Promise<string> {
  const root = await mkdtemp("/tmp/shop-");
  const files = {
    "package.json":
      '{ "name": "shop", "type": "module" }\n',
    "cart.ts": `const items: string[] = [];
export const add = (item: string) => items.push(item);
export const list = () => [...items];
export const clear = () => (items.length = 0);
`,
    "cart.test.ts": `import { expect, test } from "bun:test";
import { add, list } from "./cart";

test("a new cart is empty", () => {
  expect(list()).toEqual([]);
});
test("adds an item", () => {
  add("tea");
  expect(list()).toContain("tea");
});
test("returns a copy", () => {
  list().push("nothing");
  expect(list()).not.toContain("nothing");
});
`,
  };
  for (const [path, text] of Object.entries(files)) {
    await Bun.write(`${root}/${path}`, text);
  }
  const git = (...args: string[]) =>
    must(
      [
        "git",
        "-c",
        "user.name=t",
        "-c",
        "user.email=t@t.t",
        ...args,
      ],
      { cwd: root },
    );
  await git("init", "-q", "-b", "main");
  await git("add", "-A");
  await git("commit", "-qm", "start");
  return root;
}
