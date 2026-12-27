import { SQL } from "bun";

const sql = new SQL(Bun.env.DATABASE_URL!, { max: 10 });
await sql`DROP TABLE IF EXISTS tickets`;
await sql`CREATE TABLE tickets (id int, units int)`;

async function buyWrong() {
  const [t] = await sql`SELECT units FROM tickets`;
  if (t.units <= 0) return false;
  await Bun.sleep(1); // any work between reading and writing
  await sql`UPDATE tickets SET units = ${t.units - 1}`;
  return true;
}

async function buyRight() {
  const rows = await sql`
    UPDATE tickets SET units = units - 1
    WHERE units > 0 RETURNING units`;
  return rows.length === 1;
}

async function simulate(buy: () => Promise<boolean>) {
  await sql`DELETE FROM tickets`;
  await sql`INSERT INTO tickets VALUES (1, 5)`;
  const attempts = Array.from({ length: 20 }, buy);
  const sold = (await Promise.all(attempts)).filter(
    Boolean,
  );
  return sold.length;
}

console.log("oversold:", (await simulate(buyWrong)) > 5);
console.log("sold correctly:", await simulate(buyRight));
await sql.close();
