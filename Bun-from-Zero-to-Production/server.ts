import page from "./index.html";
import type { Task } from "./shared";

const tasks: Task[] = [
  { id: 1, title: "Try Bun", done: true },
];

export const server = Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  routes: {
    "/": page,
    "/api/tasks": {
      GET: () => Response.json(tasks),
      POST: async (req) => {
        const body: any = await req
          .json()
          .catch(() => null);
        const title = String(body?.title ?? "").trim();
        if (!title) {
          return Response.json(
            { error: "Write a title" },
            { status: 422 },
          );
        }
        const task = {
          id: tasks.length + 1,
          title,
          done: false,
        };
        tasks.push(task);
        return Response.json(task, { status: 201 });
      },
    },
  },
});
