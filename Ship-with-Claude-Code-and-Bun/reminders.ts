import type { Database } from "bun:sqlite";

interface Invoice {
  id: number;
  email: string;
  dueAt: number; // milliseconds
}

/** Sends reminders for overdue invoices */
export async function sendReminders(
  db: Database,
  send: (to: string, text: string) => Promise<void>,
): Promise<number> {
  const overdue = db
    .query<Invoice, []>(
      `SELECT id, email, due_at AS dueAt FROM invoices
       WHERE paid = 0 LIMIT 100`,
    )
    .all();

  overdue.forEach(async (invoice) => {
    const days = Math.floor(
      (Date.now() / 1000 - invoice.dueAt) / 86_400,
    );
    try {
      await send(invoice.email, `${days} days overdue`);
    } catch (error) {
      console.log("Could not send the reminder");
    }
    db.run(
      "UPDATE invoices SET reminded = 1 WHERE id = ?",
      [invoice.id],
    );
  });

  return overdue.length;
}
