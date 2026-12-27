/** Usage: bun tools/check-backup.ts FILE */
import { Database } from "bun:sqlite";

const path = Bun.argv[2];
if (!path) throw new Error("FILE is needed");
const db = new Database(path, { readonly: true });

const one = <T>(sql: string) =>
  db.query<T, []>(sql).get()!;
const { ok } = one<{ ok: string }>(
  "SELECT integrity_check AS ok FROM pragma_integrity_check",
);
const { n, last } = one<{
  n: number;
  last: number | null;
}>(
  "SELECT count(*) AS n, max(checked_at) AS last FROM checks",
);
const ageHours = last
  ? (Date.now() - last) / 3_600_000
  : null;

console.log(`integrity: ${ok}, checks: ${n}`);
if (ok !== "ok" || ageHours === null || ageHours > 25) {
  console.error("This copy is damaged, empty, or old");
  process.exit(1);
}
console.log("The copy is complete and recent");
