const tokens = (text: string) =>
  Math.ceil(text.length / 4);
const show = (what: string, text: string) =>
  console.log(what.padEnd(34), tokens(text));

const docs = "node_modules/bun-types/docs";
const cron = await Bun.file(
  `${docs}/runtime/cron.mdx`,
).text();
const lock = `"pkg-000": ["pkg-000@1.0.0", "", {}, "sha…"],\n`;
const pass = "(pass) orders > saves an order [0.42ms]\n";

show("A request of 100 words", "word, ".repeat(100));
show("The documentation of Bun.cron", cron);
show("A lockfile with 800 packages", lock.repeat(800));
show("3,000 lines of passing tests", pass.repeat(3000));
