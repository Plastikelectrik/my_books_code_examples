async function findNative(root: string) {
  const found = new Map<string, string>();
  const glob = new Bun.Glob("**/{binding.gyp,*.node}");
  const options = { cwd: root, followSymlinks: true };
  for await (const path of glob.scan(options)) {
    const parts = path
      .split("/node_modules/")
      .at(-1)!
      .split("/");
    const name = parts[0]!.startsWith("@")
      ? parts.slice(0, 2).join("/")
      : parts[0]!;
    found.set(name, path.split("/").at(-1)!);
  }
  return found;
}

// A sample folder with one native package and one normal
await Bun.write(
  "demo_modules/fast-hash/build/hash.node",
  "",
);
await Bun.write("demo_modules/left-pad/index.js", "");

const native = await findNative("demo_modules");
for (const [name, file] of native)
  console.log(name, "->", file);
console.log("review these packages:", native.size);
