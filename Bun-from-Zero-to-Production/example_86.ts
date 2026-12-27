import { Database } from "bun:sqlite";

class TaskRow {
  id!: number;
  title!: string;
  done!: number;

  get label() {
    return `${this.done ? "[x]" : "[ ]"} ${this.title}`;
  }
}

const db = new Database(":memory:", { strict: true });
db.run(`CREATE TABLE tasks (
  id INTEGER PRIMARY KEY, title TEXT, done INTEGER
) STRICT`);
db.run(
  "INSERT INTO tasks VALUES (1, 'Read', 1), (2, 'Try', 0)",
);

const tasks = db
  .query("SELECT * FROM tasks")
  .as(TaskRow)
  .all();
for (const task of tasks) console.log(task.label);
