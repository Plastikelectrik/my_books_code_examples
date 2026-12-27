import type { Database } from "bun:sqlite";
import type { Project, Task } from "../shared/types";

type TaskRow = {
  id: number;
  title: string;
  done: number;
};
const toTask = (row: TaskRow): Task => ({
  ...row,
  done: row.done === 1,
});

/** Condition that every query on tasks must include */
const IS_MEMBER = `project_id IN (
  SELECT project_id FROM members WHERE user_id = $userId
)`;

export class Projects {
  constructor(private db: Database) {}

  list(userId: number): Project[] {
    return this.db
      .query<Project, { userId: number }>(
        `SELECT p.id, p.name FROM projects p
         JOIN members m ON m.project_id = p.id
         WHERE m.user_id = $userId ORDER BY p.name`,
      )
      .all({ userId });
  }

  create(userId: number, name: string): Project {
    return this.db.transaction(() => {
      const project = this.db
        .query<Project, [string]>(
          "INSERT INTO projects (name) VALUES (?) RETURNING *",
        )
        .get(name)!;
      this.db
        .query("INSERT INTO members VALUES (?, ?)")
        .run(project.id, userId);
      return project;
    })();
  }

  isMember(userId: number, projectId: number): boolean {
    const row = this.db
      .query(
        `SELECT 1 FROM members
         WHERE project_id = ? AND user_id = ?`,
      )
      .get(projectId, userId);
    return row !== null;
  }

  /** Adds an existing user. Does nothing if there is none */
  invite(projectId: number, email: string) {
    this.db
      .query(
        `INSERT INTO members (project_id, user_id)
         SELECT ?, id FROM users WHERE email = ?
         ON CONFLICT DO NOTHING`,
      )
      .run(projectId, email);
  }

  tasks(userId: number, projectId: number): Task[] {
    return this.db
      .query<
        TaskRow,
        { userId: number; projectId: number }
      >(
        `SELECT id, title, done FROM tasks
         WHERE project_id = $projectId AND ${IS_MEMBER}
         ORDER BY done, id`,
      )
      .all({ userId, projectId })
      .map(toTask);
  }

  addTask(projectId: number, title: string): Task {
    const row = this.db
      .query<TaskRow, [number, string]>(
        `INSERT INTO tasks (project_id, title) VALUES (?, ?)
         RETURNING id, title, done`,
      )
      .get(projectId, title)!;
    return toTask(row);
  }

  /** Returns the project, or null if not allowed */
  setDone(userId: number, id: number, done: boolean) {
    const row = this.db
      .query<
        { project_id: number },
        { userId: number; id: number; done: number }
      >(
        `UPDATE tasks SET done = $done
         WHERE id = $id AND ${IS_MEMBER} RETURNING project_id`,
      )
      .get({ userId, id, done: done ? 1 : 0 });
    return row?.project_id ?? null;
  }

  deleteTask(userId: number, id: number) {
    const row = this.db
      .query<
        { project_id: number },
        { userId: number; id: number }
      >(
        `DELETE FROM tasks
         WHERE id = $id AND ${IS_MEMBER} RETURNING project_id`,
      )
      .get({ userId, id });
    return row?.project_id ?? null;
  }
}
