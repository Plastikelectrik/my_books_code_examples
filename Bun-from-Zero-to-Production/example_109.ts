import { Database } from "bun:sqlite";

const db = new Database(":memory:", { strict: true });
db.run(`CREATE TABLE tasks (
  id INTEGER PRIMARY KEY, owner_id INTEGER, title TEXT
) STRICT`);
db.run(
  "INSERT INTO tasks VALUES (1, 7, 'Mine'), (2, 8, 'Not')",
);

function findTask(userId: number, taskId: number) {
  return db
    .query(
      "SELECT id, title FROM tasks WHERE id=? AND owner_id=?",
    )
    .get(taskId, userId);
}

console.log(findTask(7, 1));
console.log(findTask(7, 2)); // exists, but belongs to user 8
