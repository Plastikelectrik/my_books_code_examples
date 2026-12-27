import { Database } from "bun:sqlite";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

/** Makes a copy, verifies it, and removes the oldest ones */
export function backup(
  path: string,
  folder: string,
  options: { keep?: number; now?: Date } = {},
): string {
  const { keep = 14, now = new Date() } = options;
  mkdirSync(folder, { recursive: true });
  const stamp = now.toISOString().replace(/[:.]/g, "-");
  const target = join(
    folder,
    `caretaker-${stamp}.sqlite`,
  );

  using db = new Database(path, { readonly: true });
  db.query("VACUUM INTO ?").run(target);

  // A copy that nobody has opened is only a hope
  using copy = new Database(target, { readonly: true });
  const check = copy
    .query<{ integrity_check: string }, []>(
      "PRAGMA integrity_check",
    )
    .get();
  if (check?.integrity_check !== "ok") {
    throw new Error(`The copy is damaged: ${target}`);
  }
  const old = readdirSync(folder)
    .filter((name) => /^caretaker-.*\.sqlite$/.test(name))
    .sort()
    .slice(0, -keep);
  for (const name of old) rmSync(join(folder, name));
  return target;
}

if (import.meta.main) {
  const data = process.env.DATA ?? "data";
  console.log(
    backup(`${data}/caretaker.sqlite`, `${data}/backups`),
  );
}
