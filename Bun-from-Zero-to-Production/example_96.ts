import { SQL } from "bun";

const sql = new SQL(Bun.env.MYSQL_URL!);

await sql`DROP TABLE IF EXISTS tasks`;
await sql`CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL
)`;

const result = await sql`
  INSERT INTO tasks ${sql({ title: "Hello, MariaDB" })}`;
console.log("new id:", result.lastInsertRowid);

const rows = await sql`SELECT * FROM tasks`;
console.log(rows[0]);
await sql.close();
