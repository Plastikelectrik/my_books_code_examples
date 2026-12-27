import { Database } from "bun:sqlite";

const db = new Database(":memory:", { strict: true });
db.run(`
  CREATE TABLE accounts (
    name TEXT PRIMARY KEY,
    balance INTEGER NOT NULL CHECK (balance >= 0)
  ) STRICT
`);
db.run(
  "INSERT INTO accounts VALUES ('ana', 100), ('leo', 20)",
);

const add = db.query(
  "UPDATE accounts SET balance=balance+$n WHERE name=$name",
);

const transfer = db.transaction(
  (from: string, to: string, amount: number) => {
    add.run({ name: to, n: amount });
    add.run({ name: from, n: -amount });
  },
);

transfer("ana", "leo", 30);
try {
  transfer("ana", "leo", 500); // more than Ana has
} catch (error) {
  console.log("rejected:", (error as Error).message);
}
console.log(db.query("SELECT * FROM accounts").all());
