import { sql } from "bun";

const received: string[] = [];
const subscription = await sql.listen(
  "tasks",
  (payload) => {
    received.push(payload);
  },
);

await sql.begin(async (tx) => {
  await tx.notify("tasks", JSON.stringify({ id: 1 }));
  console.log("before commit:", received.length);
});

await Bun.sleep(50);
console.log("after commit:", received);

await subscription.unlisten();
await sql.close();
