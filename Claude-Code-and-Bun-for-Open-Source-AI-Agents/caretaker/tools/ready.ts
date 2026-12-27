import { $ } from "bun";
import { existsSync } from "node:fs";
import { checkOutgoing } from "../src/safety/outgoing";

const FILES = {
  "README.md": "what it is, and how it is started",
  LICENSE: "without it, nobody can use it",
  "CONTRIBUTING.md": "how to help",
  "SECURITY.md": "how to report a hole in private",
  "CHANGELOG.md": "what changes in each version",
  ".env.example": "which configuration it needs",
};

export async function problems(
  folder: string,
): Promise<string[]> {
  const found: string[] = [];
  for (const [name, why] of Object.entries(FILES)) {
    if (!existsSync(`${folder}/${name}`)) {
      found.push(`${name} is missing: ${why}`);
    }
  }
  const { license } = await Bun.file(
    `${folder}/package.json`,
  ).json();
  if (!license)
    found.push("package.json does not name a license");

  const git = async (...args: string[]) =>
    (
      await $`git ${args}`.cwd(folder).quiet().text()
    ).trim();
  const tracked = (await git("ls-files")).split("\n");
  for (const path of tracked) {
    if (
      /(^|\/)\.env$|\.sqlite|^traces\/|\.pem$/.test(path)
    ) {
      found.push(`${path} should not be in Git`);
    }
    const { size } = Bun.file(`${folder}/${path}`);
    if (size > 1_000_000)
      found.push(`${path} is very large`);
  }

  // Every line that was ever added, also if it was deleted
  const history = await git(
    "log",
    "--all",
    "-p",
    "--format=@%h",
  );
  let commit = "";
  for (const line of history.split("\n")) {
    if (line.startsWith("@") && !line.startsWith("@@")) {
      commit = line.slice(1);
    }
    if (
      !line.startsWith("+") ||
      /"sha512-|sha256:/.test(line)
    ) {
      continue;
    }
    const { problems } = checkOutgoing(line, {
      hosts: [],
    });
    for (const problem of problems) {
      found.push(`commit ${commit}: ${problem}`);
    }
  }
  return [...new Set(found)];
}

if (import.meta.main) {
  const found = await problems(".");
  console.log(
    found.map((p) => `- ${p}`).join("\n") || "Ready",
  );
  process.exit(found.length > 0 ? 1 : 0);
}
