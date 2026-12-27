import { Database } from "bun:sqlite";

const db = new Database(":memory:");
db.run("CREATE TABLE monitors (name TEXT)");
db.run("INSERT INTO monitors VALUES ('existing')");
db.run("ALTER TABLE monitors ADD COLUMN paused INTEGER");
db.run("INSERT INTO monitors VALUES ('new', 0)");

const watched = db
  .query("SELECT name FROM monitors WHERE paused = 0")
  .values();
console.log("watched after updating:", watched.flat());
