import { $ } from "bun";

await $`rm -rf dist`;

const result = await Bun.build({
  entrypoints: ["src/main.ts"],
  outdir: "dist",
  target: "bun",
  minify: true,
  sourcemap: "linked",
  define: { "process.env.NODE_ENV": '"production"' },
});

for (const file of result.outputs) {
  console.log(
    file.kind.padEnd(12),
    file.path.split("dist/")[1],
  );
}
