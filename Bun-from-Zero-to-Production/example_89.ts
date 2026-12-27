import { sql } from "bun";

await sql`DROP TABLE IF EXISTS tasks`;
await sql`
  CREATE TABLE tasks (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title text NOT NULL CHECK (length(title) <= 120),
    tags text[] NOT NULL DEFAULT '{}',
    due date
  )`;

const title = "Prepare the demo'; DROP TABLE tasks; --";
await sql`INSERT INTO tasks (title) VALUES (${title})`;

const rows = await sql`SELECT id, title, tags FROM tasks`;
console.log(rows[0]);
console.log("rows:", rows.count);
await sql.close();
