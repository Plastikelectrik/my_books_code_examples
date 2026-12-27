import { ToolError } from "../agent/tool";
import type { Workspace } from "../tools/workspace";

/** Returns the references that cannot be true */
export async function falseEvidence(
  space: Workspace,
  evidence: string[],
): Promise<string[]> {
  const wrong: string[] = [];
  for (const reference of evidence) {
    const [, path, line] =
      reference.match(/^([^\s:]+)(?::(\d+))?$/) ?? [];
    if (!path) {
      wrong.push(`${reference} (is not a "path:line")`);
      continue;
    }
    try {
      const file = Bun.file(space.path(path));
      const lines = (await file.text()).split(
        "\n",
      ).length;
      if (Number(line ?? 1) > lines) {
        wrong.push(
          `${reference} (it has ${lines} lines)`,
        );
      }
    } catch (error) {
      const isExpected =
        error instanceof ToolError ||
        (error as NodeJS.ErrnoException).code ===
          "ENOENT";
      if (!isExpected) throw error;
      wrong.push(`${reference} (it does not exist)`);
    }
  }
  return wrong;
}
