bun --version
bun -e 'import { Database } from "bun:sqlite";
const db = new Database(":memory:");
console.log("SQLite", db.query("SELECT sqlite_version()")
  .values()[0][0]);'
