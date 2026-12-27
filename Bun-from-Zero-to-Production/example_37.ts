import { mkdir, readdir, rm } from "node:fs/promises";

await rm("site", { recursive: true, force: true });
await mkdir("site/posts", { recursive: true });
await Bun.write("site/index.html", "<h1>Home</h1>");
await Bun.write("site/posts/one.md", "# One");
await Bun.write("site/posts/two.md", "# Two");

const everything = await readdir("site", {
  recursive: true,
});
console.log(everything.sort());

const glob = new Bun.Glob("**/*.md");
const found = await Array.fromAsync(glob.scan("site"));
console.log(found.sort());

console.log(
  glob.match("posts/draft.md"),
  glob.match("a.txt"),
);
