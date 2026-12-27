import { Database } from "bun:sqlite";
import { rmSync } from "node:fs";

rmSync("backup.sqlite", { force: true });

const db = new Database("app.sqlite", { strict: true });
db.run("CREATE TABLE IF NOT EXISTS notes (text TEXT)");
db.run("DELETE FROM notes");
db.run("INSERT INTO notes VALUES ('important')");

db.query("VACUUM INTO ?").run("backup.sqlite");
db.close();

const copy = new Database("backup.sqlite", {
  readonly: true,
});
console.log(copy.query("SELECT * FROM notes").all());
console.log(copy.query("PRAGMA integrity_check").get());
