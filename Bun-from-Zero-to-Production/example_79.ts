import { Database } from "bun:sqlite";

const db = new Database(":memory:", { strict: true });
db.run(
  "CREATE TABLE users (name TEXT, secret TEXT) STRICT",
);
db.run(
  "INSERT INTO users VALUES ('ana', 'A1'), ('leo', 'B2')",
);

const input = "nobody' OR '1'='1";

// WRONG: the input becomes part of the program
const unsafe = db.query(
  `SELECT * FROM users WHERE name = '${input}'`,
);
console.log("unsafe:", unsafe.all().length, "rows");

// RIGHT: the input is only a value
const safe = db.query(
  "SELECT * FROM users WHERE name = $name",
);
console.log(
  "safe:  ",
  safe.all({ name: input }).length,
  "rows",
);
