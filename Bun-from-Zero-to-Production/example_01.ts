import { Database } from "bun:sqlite";

const db = new Database(":memory:");
db.run(`CREATE TABLE notes (
  id INTEGER PRIMARY KEY,
  text TEXT NOT NULL
)`);
const insert = db.query(
  "INSERT INTO notes (text) VALUES (?) RETURNING *",
);

const server = Bun.serve({
  port: 0, // any free port
  routes: {
    "/notes": {
      GET: () =>
        Response.json(
          db.query("SELECT * FROM notes").all(),
        ),
      POST: async (req) => {
        const text = await req.text();
        const note = insert.get(text);
        return Response.json(note, { status: 201 });
      },
    },
  },
});

const url = new URL("/notes", server.url);
await fetch(url, { method: "POST", body: "Learn Bun" });
await fetch(url, {
  method: "POST",
  body: "Build something",
});
console.log(await (await fetch(url)).json());

await server.stop();
