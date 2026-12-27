import { SQL } from "bun";

const sql = new SQL(Bun.env.DATABASE_URL!, {
  transform: SQL.camel,
});

const [row] = await sql`
  SELECT 1 AS project_id, 'open' AS current_state`;
console.log(row);
await sql.close();
