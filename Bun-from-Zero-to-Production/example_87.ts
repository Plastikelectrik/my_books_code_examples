import type { Database } from "bun:sqlite";
import { migrate } from "./migrate";
import { openDatabase } from "./open-db";

interface Task {
  id: number;
  title: string;
  priority: string;
  done: boolean;
}
type Row = Omit<Task, "done"> & { done: number };

const COLUMNS = "id, title, priority, done";
const toTask = (row: Row): Task => ({
  ...row,
  done: row.done === 1,
});

export class TaskStore {
  constructor(private db: Database) {}

  add(
    projectId: number,
    title: string,
    priority = "normal",
  ) {
    const row = this.db
      .query<Row, [number, string, string]>(
        `INSERT INTO tasks (project_id, title, priority)
         VALUES (?, ?, ?) RETURNING ${COLUMNS}`,
      )
      .get(projectId, title, priority)!;
    return toTask(row);
  }

  pending(projectId: number): Task[] {
    return this.db
      .query<Row, [number]>(
        `SELECT ${COLUMNS} FROM tasks
         WHERE project_id = ? AND done = 0 ORDER BY id`,
      )
      .all(projectId)
      .map(toTask);
  }

  complete(id: number): boolean {
    const sql = "UPDATE tasks SET done = 1 WHERE id = ?";
    return this.db.query(sql).run(id).changes === 1;
  }
}

const db = openDatabase(":memory:");
migrate(db);
db.run("INSERT INTO projects (name) VALUES ('Website')");

const store = new TaskStore(db);
store.add(1, "Write the copy", "high");
store.add(1, "Choose colors");
console.log(store.complete(1), store.complete(99));
console.log(store.pending(1));
