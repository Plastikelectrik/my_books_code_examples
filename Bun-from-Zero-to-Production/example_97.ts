import { SQL } from "bun";

const sql = new SQL(Bun.env.DATABASE_URL!);

await Bun.write(
  "migrations/001_projects.sql",
  "CREATE TABLE projects (id int PRIMARY KEY, name text);",
);
await Bun.write(
  "migrations/002_archived.sql",
  "ALTER TABLE projects ADD COLUMN archived bool;",
);

async function migrate(folder: string) {
  const glob = new Bun.Glob("*.sql");
  const files = await Array.fromAsync(glob.scan(folder));

  return sql.begin(async (tx) => {
    // Only one process at a time gets past this line
    await tx`SELECT pg_advisory_xact_lock(727274)`;
    await tx`CREATE TABLE IF NOT EXISTS migrations (
      name text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )`;
    const done =
      await tx`SELECT name FROM migrations`.values();
    const applied = new Set(done.flat());

    const pending = files
      .sort()
      .filter((f) => !applied.has(f));
    for (const name of pending) {
      const text = await Bun.file(
        `${folder}/${name}`,
      ).text();
      await tx.unsafe(text);
      await tx`INSERT INTO migrations (name) VALUES (${name})`;
    }
    return pending;
  });
}

await sql`DROP TABLE IF EXISTS migrations, projects`;
console.log(await migrate("migrations"));
console.log(await migrate("migrations"));
await sql.close();
