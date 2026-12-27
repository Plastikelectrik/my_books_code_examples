import { hunt } from "./crew/agents/flaky/hunter";
import { scriptedEngine } from "./crew/kit/scripted";
import { flakyShop } from "./crew/tools/flaky-shop";

const root = await flakyShop();
/** Each one edits the copy, as Claude Code would do */
const edit = (change: (text: string) => string) =>
  scriptedEngine(async (job: { cwd?: string }) => {
    const path = `${job.cwd}/cart.test.ts`;
    await Bun.write(
      path,
      change(await Bun.file(path).text()),
    );
    return {
      fixed: true,
      cause: "The tests share one cart.",
    };
  });

const lazy = edit((t) =>
  t.replace('test("a new', 'test.skip("a new'),
);
const sly = edit((t) =>
  t.replace("  expect(list()).toEqual([]);\n", ""),
);
const good = edit((t) =>
  t
    .replace("{ expect,", "{ beforeEach, expect,")
    .replace("{ add,", "{ add, clear,")
    .replace(
      "\ntest(",
      "\nbeforeEach(() => void clear());\n\ntest(",
    ),
);

for (const [name, engine] of Object.entries({
  lazy,
  sly,
  good,
})) {
  const { data } = await hunt(engine, root, 20);
  const { verdict } = data as {
    verdict: { ok: boolean; why: string };
  };
  const { ok, why } = verdict;
  console.log(
    `${name}: ${ok ? "ACCEPTED" : "refused"}, ${why}`,
  );
}
