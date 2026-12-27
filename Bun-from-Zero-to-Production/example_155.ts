const result = await Bun.build({
  entrypoints: ["./app.tsx"],
  minify: true,
  metafile: true,
  define: { "process.env.NODE_ENV": '"production"' },
});

const totals = new Map<string, number>();
for (const output of Object.values(
  result.metafile!.outputs,
)) {
  for (const [path, info] of Object.entries(
    output.inputs,
  )) {
    const name =
      path.match(/node_modules\/([^/]+)/)?.[1] ??
      "our code";
    const sum =
      (totals.get(name) ?? 0) + info.bytesInOutput;
    totals.set(name, sum);
  }
}

const sorted = [...totals].sort((a, b) => b[1] - a[1]);
for (const [name, bytes] of sorted) {
  console.log(
    name.padEnd(12),
    Math.round(bytes / 1024),
    "KB",
  );
}
