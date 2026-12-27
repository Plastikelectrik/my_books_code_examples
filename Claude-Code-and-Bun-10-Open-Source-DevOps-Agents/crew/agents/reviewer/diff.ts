export interface Line {
  kind: "+" | "-" | " ";
  /** Number in the new file. Null if it was removed */
  at: number | null;
  text: string;
}
export interface Change {
  path: string;
  status: "added" | "deleted" | "changed";
  lines: Line[];
  added: number;
  removed: number;
}

export function readDiff(diff: string): Change[] {
  const changes: Change[] = [];
  let at = 0;
  // Inside a hunk, "--- x" is a removed line, and not a header
  let left = { old: 0, new: 0 };
  for (const line of diff.split("\n")) {
    const change = changes.at(-1);
    if (left.old <= 0 && left.new <= 0) {
      const start = line.match(
        /^diff --git a\/.* b\/(.*)$/,
      );
      const hunk = line.match(
        /^@@ -\d+(?:,(\d+))? \+(\d+)(?:,(\d+))?/,
      );
      if (start) {
        changes.push({
          path: start[1]!,
          status: "changed",
          lines: [],
          added: 0,
          removed: 0,
        });
      } else if (line.startsWith("new file") && change) {
        change.status = "added";
      } else if (
        line.startsWith("deleted file") &&
        change
      ) {
        change.status = "deleted";
      } else if (hunk) {
        at = Number(hunk[2]);
        left = {
          old: Number(hunk[1] ?? 1),
          new: Number(hunk[3] ?? 1),
        };
      }
      continue;
    }
    if (!change || line.startsWith("\\")) continue;
    const kind = (line[0] ?? " ") as Line["kind"];
    const text = line.slice(1);
    if (kind === "-") {
      change.lines.push({ kind, at: null, text });
      change.removed++;
      left.old--;
    } else {
      change.lines.push({ kind, at: at++, text });
      left.new--;
      if (kind === "+") change.added++;
      else left.old--;
    }
  }
  return changes;
}
