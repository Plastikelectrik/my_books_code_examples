import { $ } from "bun";
import { relative, resolve } from "node:path";

function refuse(reason: string): never {
  console.error(reason);
  process.exit(2); // 2 means "do not do it"
}

try {
  const input = await Bun.stdin.json();
  const root =
    process.env.CLAUDE_PROJECT_DIR ?? input.cwd;
  const target = String(
    input.tool_input?.file_path ?? "",
  );
  const file = relative(root, resolve(input.cwd, target));

  if (/(^|\/)\.env(\.|$)/.test(file)) {
    refuse(
      `${file} contains secrets. Ask the person to edit it`,
    );
  }
  if (/^src\/db\/sql\/.+\.sql$/.test(file)) {
    const known = await $`git ls-files -- ${file}`
      .cwd(root)
      .quiet()
      .text();
    if (known.trim()) {
      refuse(
        `${file} is already committed. Databases that have ` +
          "applied it would never see the change. Create a " +
          "new migration with the skill new-migration",
      );
    }
  }
} catch (error) {
  // If the check itself fails, do not let the edit pass
  refuse(
    `protect.ts could not check this edit: ${error}`,
  );
}
