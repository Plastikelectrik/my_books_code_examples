import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { openDatabase } from "../src/db/open";

const V1 = "src/db/sql/001_initial.sql";

test("002: existing monitors are not paused", async () => {
  const path = `/tmp/migration-${crypto.randomUUID()}.sqlite`;

  // A database as the first version left it
  const old = new Database(path);
  old.run(await Bun.file(V1).text());
  old.run("CREATE TABLE applied_migrations (name TEXT)");
  old.run(
    "INSERT INTO applied_migrations VALUES ('001_initial')",
  );
  old.run(`INSERT INTO monitors (name, url, interval_sec)
    VALUES ('Shop', 'https://shop.example/', 60)`);
  old.close();

  const db = openDatabase(path);
  expect(
    db.query("SELECT name, paused FROM monitors").all(),
  ).toEqual([{ name: "Shop", paused: 0 }]);
  db.close();
});
