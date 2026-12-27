import { SQL } from "bun";

const sql = new SQL(Bun.env.DATABASE_URL!, {
  max: 2, // connections in the pool
  idleTimeout: 30, // close them after 30 s without use
  connectionTimeout: 10, // seconds to wait when connecting
  connection: { application_name: "taskforge" },
});

const start = performance.now();
await Promise.all([
  sql`SELECT pg_sleep(0.1)`,
  sql`SELECT pg_sleep(0.1)`,
  sql`SELECT pg_sleep(0.1)`,
  sql`SELECT pg_sleep(0.1)`,
]);
const ms = performance.now() - start;
console.log("four queries, two connections");
console.log("time near 200 ms:", ms >= 190 && ms < 350);
await sql.close();
