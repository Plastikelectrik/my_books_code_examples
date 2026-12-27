import {
  afterAll,
  beforeAll,
  expect,
  test,
} from "bun:test";
import { keep } from "../agents/keeper/keeper";
import {
  batches,
  plan,
  sizeOf,
} from "../agents/keeper/plan";
import { advisories } from "../agents/keeper/registry";
import type { Ask } from "../kit/engine";
import { must } from "../kit/run";
import { scriptedEngine } from "../kit/scripted";
import type { Shape } from "../kit/shape";
import {
  NOW,
  oldShop,
  startRegistry,
} from "../tools/registry";

test.each([
  ["1.2.3", "1.2.4", "patch"],
  ["1.2.3", "1.3.0", "minor"],
  ["1.9.9", "2.0.0", "major"],
  ["0.3.1", "0.4.0", "major"],
] as const)("%s to %s is a %s", (from, to, size) => {
  expect(sizeOf(from, to)).toBe(size);
});

const DAY = 86_400_000;
const facts = (vulnerable?: string) => ({
  installed: [{ name: "a", version: "1.0.0" }],
  releases: {
    a: [
      { version: "1.0.1", published: NOW - 1 * DAY },
      { version: "1.2.0", published: NOW - 30 * DAY },
      { version: "2.0.0", published: NOW - 10 * DAY },
    ],
  },
  advisories: vulnerable
    ? [
        {
          name: "a",
          title: "Hole",
          severity: "high",
          vulnerable,
        },
      ]
    : [],
});

test("small and large ones are proposed separately", () => {
  const updates = plan(facts(), { now: NOW });
  expect(updates.map((u) => u.to)).toEqual([
    "1.2.0",
    "2.0.0",
  ]);
  expect(batches(updates)).toHaveLength(2);
});

test("a hole does not wait", () => {
  const [update, ...rest] = plan(facts("<1.0.1"), {
    now: NOW,
  });
  expect(update).toMatchObject({
    to: "1.0.1",
    closes: "Hole (high)",
  });
  expect(rest).toEqual([]);
});

test("a hole without a solution is not invented", () => {
  expect(plan(facts("*"), { now: NOW })).toEqual([]);
});

let registry: Awaited<ReturnType<typeof startRegistry>>;
beforeAll(async () => {
  registry = await startRegistry();
});
afterAll(() => registry.stop(true));

/** Changes the copy as Claude Code would do */
const editing = (
  path: string,
  change: (text: string) => string,
) =>
  scriptedEngine(async ({ cwd }: Ask<Shape>) => {
    const file = `${cwd}/${path}`;
    await Bun.write(
      file,
      change(await Bun.file(file).text()),
    );
    return { adapted: true, summary: "Done" };
  });
const stateOf = async (
  engine: ReturnType<typeof scriptedEngine>,
) => {
  const shop = await oldShop();
  const { results } = await keep(engine, shop, {
    now: NOW,
  });
  const links = results.find(
    (r) => r.updates[0]!.name === "links",
  )!;
  return { shop, results, links };
};

test("isolates the culprit", async () => {
  const good = editing("page.ts", (t) =>
    t
      .replace("{ slug }", "{ slugify as s }")
      .replace("slug(t)", "s({text:t})"),
  );
  const { shop, results, links } = await stateOf(good);
  const summary = results.map((r) => [
    r.updates[0]!.name,
    r.state,
  ]);
  expect(Object.fromEntries(summary)).toEqual({
    money: "ready",
    dates: "blocked",
    words: "ready",
    links: "adapted",
  });
  const show = [
    "git",
    "show",
    "--stat",
    "--format=",
    links.branch!,
  ];
  const files = await must(show, { cwd: shop });
  expect(files).toContain("page.ts");
  expect(files).not.toContain("page.test.ts");
}, 60_000);

test.each([
  [
    "the tests",
    "page.test.ts",
    "It wanted to change page.test.ts",
  ],
  [
    "the versions",
    "package.json",
    "It wanted to change package.json",
  ],
  [
    "something useless",
    "page.ts",
    "The tests still fail",
  ],
])(
  "it cannot escape by changing %s",
  async (_, path, note) => {
    const { links } = await stateOf(
      editing(path, (t) => `${t}\n`),
    );
    expect(links).toMatchObject({
      state: "blocked",
      branch: null,
    });
    expect(links.note).toContain(note);
  },
  60_000,
);

test("if it cannot audit, it says so", async () => {
  const before = process.env.BUN_CONFIG_REGISTRY;
  const shop = await oldShop();
  process.env.BUN_CONFIG_REGISTRY = "http://127.0.0.1:9/";
  await expect(advisories(shop)).rejects.toThrow(
    "did not answer",
  );
  process.env.BUN_CONFIG_REGISTRY = before;
}, 60_000);
