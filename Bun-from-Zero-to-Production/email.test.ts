import { expect, test } from "bun:test";

const reminder = (name: string, tasks: string[]) =>
  [`Hello, ${name}:`, ...tasks.map((t) => `- ${t}`)].join(
    "\n",
  );

test("text of the reminder", () => {
  const text = reminder("Ana", ["Pay rent", "Call Leo"]);
  expect(text).toMatchInlineSnapshot(`
    "Hello, Ana:
    - Pay rent
    - Call Leo"
  `);
});
