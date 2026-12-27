import { sql } from "bun";

await sql`DROP TABLE IF EXISTS stock`;
await sql`CREATE TABLE stock (
  item text PRIMARY KEY,
  units int NOT NULL CHECK (units >= 0)
)`;
await sql`INSERT INTO stock VALUES ('chair', 3), ('desk', 0)`;

async function order(items: string[]) {
  return sql.begin(async (tx) => {
    for (const item of items) {
      await tx`
        UPDATE stock SET units = units - 1
        WHERE item = ${item}`;
    }
    return "ordered";
  });
}

console.log(await order(["chair"]));
try {
  await order(["chair", "desk"]);
} catch (error) {
  if (error instanceof Bun.SQL.PostgresError) {
    console.log(error.errno, error.constraint);
  }
}
console.log(
  (await sql`SELECT * FROM stock ORDER BY item`)[0],
);
await sql.close();
