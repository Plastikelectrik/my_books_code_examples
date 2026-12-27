import { Database } from "bun:sqlite";
import { sendReminders } from "./reminders";

const db = new Database(":memory:");
db.run(`CREATE TABLE invoices (id INTEGER PRIMARY KEY,
  email TEXT, due_at INTEGER, paid INTEGER DEFAULT 0,
  reminded INTEGER DEFAULT 0)`);
const DAY = 86_400_000;
const add = db.query(
  "INSERT INTO invoices (email, due_at) VALUES (?, ?)",
);
add.run("late@example.com", Date.now() - 3 * DAY);
add.run("bounces@example.com", Date.now() - 5 * DAY);
add.run("future@example.com", Date.now() + 9 * DAY);

const sent: string[] = [];
const count = await sendReminders(
  db,
  async (to, text) => {
    await Bun.sleep(1);
    if (to.startsWith("bounces"))
      throw new Error("mailbox full");
    sent.push(`${to}: ${text}`);
  },
);
console.log(
  "returned",
  count,
  "- really sent",
  sent.length,
);

await Bun.sleep(20);
console.log(sent.join("\n"));
console.table(
  db.query("SELECT email, reminded FROM invoices").all(),
);
