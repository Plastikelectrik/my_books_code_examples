import type { Database } from "bun:sqlite";

export function createApp(db: Database, port = 0) {
  return Bun.serve({
    port,
    routes: {
      "/tasks": {
        GET: () =>
          Response.json(
            db.query("SELECT * FROM tasks").all(),
          ),
        POST: async (req) => {
          const body: any = await req
            .json()
            .catch(() => null);
          const title = String(body?.title ?? "").trim();
          if (!title) {
            return Response.json(
              { error: "Title is required" },
              { status: 422 },
            );
          }
          const task = db
            .query(
              "INSERT INTO tasks(title) VALUES(?) RETURNING *",
            )
            .get(title);
          return Response.json(task, { status: 201 });
        },
      },
    },
  });
}
