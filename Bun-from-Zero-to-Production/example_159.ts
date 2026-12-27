import type { BunPlugin } from "bun";

const messages: BunPlugin = {
  name: "messages",
  setup(build) {
    build.onLoad(
      { filter: /\.msg$/ },
      async ({ path }) => {
        const text = await Bun.file(path).text();
        const entries = text
          .trim()
          .split("\n")
          .map((line) => line.split("=", 2));
        const data = Object.fromEntries(entries);
        return {
          contents: `export default ${JSON.stringify(data)}`,
          loader: "js",
        };
      },
    );
  },
};

await Bun.write(
  "i18n/en.msg",
  "hello=Hello!\nbye=See you",
);
await Bun.write(
  "i18n/main.ts",
  'import m from "./en.msg";\nconsole.log(m.hello, m.bye);',
);

const result = await Bun.build({
  entrypoints: ["./i18n/main.ts"],
  plugins: [messages],
  outdir: "i18n/out",
});
console.log("success:", result.success);
await Bun.$`bun i18n/out/main.js`;
