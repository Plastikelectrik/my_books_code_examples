import { sql } from "bun";

await sql`DROP TABLE IF EXISTS people`;
await sql`CREATE TABLE people (
  id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  city text
)`;

// Several rows with a single statement
const people = [
  { name: "Ana", email: "ana@example.com", city: "Lima" },
  {
    name: "Leo",
    email: "leo@example.com",
    city: "Madrid",
  },
  { name: "Mia", email: "mia@example.com", city: "Lima" },
];
await sql`INSERT INTO people ${sql(people)}`;

// Choose columns explicitly: anything else is ignored
const input = { name: "Ana R.", isAdmin: true };
await sql`
  UPDATE people SET ${sql(input, "name")} WHERE id = ${1}`;

// A list of values
const ids = [1, 3];
const some = await sql`
  SELECT name FROM people WHERE id IN ${sql(ids)} ORDER BY id`;
console.log(some.map((p: { name: string }) => p.name));

// Optional conditions
async function search(city?: string) {
  const filter = city ? sql`WHERE city = ${city}` : sql``;
  const [row] = await sql`
    SELECT count(*)::int AS n FROM people ${filter}`;
  return row.n;
}
console.log(await search(), await search("Lima"));
await sql.close();
