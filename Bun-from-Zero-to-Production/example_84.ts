import { migrate } from "./migrate";
import { openDatabase } from "./open-db";

const db = openDatabase(":memory:");
console.log("applied:", migrate(db));
console.log("applied:", migrate(db));

db.run("INSERT INTO projects (name) VALUES ('Website')");
db.run(
  "INSERT INTO tasks (project_id, title) VALUES (1, 'Demo')",
);
try {
  db.run(
    "INSERT INTO tasks (project_id, title) VALUES (9, 'X')",
  );
} catch (error) {
  console.log((error as Error).message);
}
db.run("DELETE FROM projects WHERE id = 1");
console.log(
  db.query("SELECT count(*) AS n FROM tasks").get(),
);
