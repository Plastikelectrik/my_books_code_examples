import { Glob } from "bun";

const LIMIT_LINES = 200;
const sources = ["CLAUDE.md", ".claude/rules/**/*.md"];
let total = 0;

for (const pattern of sources) {
  const glob = new Glob(pattern);
  for await (const path of glob.scan({ dot: true })) {
    const text = await Bun.file(path).text();
    const lines = text.trimEnd().split("\n").length;
    // Rules with "paths" load only when they are needed
    const scoped = /^---\n[\s\S]*?^paths:/m.test(text);
    const tokens = Math.ceil(text.length / 4);
    if (!scoped) total += tokens;
    const note = lines > LIMIT_LINES ? "too long" : "";
    const when = scoped ? "on demand" : "always";
    console.log(
      `${path}: ${lines} lines, ~${tokens} tokens,`,
      `${when} ${note}`.trim(),
    );
  }
}
console.log(`In every session: ~${total} tokens`);
