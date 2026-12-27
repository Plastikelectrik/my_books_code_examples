import { $ } from "bun";
import { mkdtemp } from "node:fs/promises";
import { problems } from "./caretaker/tools/ready";

const folder = await mkdtemp("/tmp/ready-");
const git = (...args: string[]) =>
  $`git -c user.name=t -c user.email=t@t.t ${args}`
    .cwd(folder)
    .quiet();
await git("init", "-q");
await Bun.write(
  `${folder}/package.json`,
  '{"license":"MIT"}',
);
await Bun.write(`${folder}/LICENSE`, "MIT ...");
const key = `ghp_${"a1B2c3D4e5".repeat(4)}`;
await Bun.write(
  `${folder}/config.ts`,
  `const key = "${key}";`,
);
await git("add", "-A");
await git("commit", "-qm", "first");

// "I have already corrected it"
await Bun.write(
  `${folder}/config.ts`,
  "const key = env.KEY;",
);
await git("add", "-A");
await git("commit", "-qm", "remove the key");

const found = await problems(folder);
console.log(
  found
    .map((p) => p.replace(/commit \w+/, "commit ..."))
    .join("\n"),
);
