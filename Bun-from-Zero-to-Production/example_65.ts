import { HttpError, errorResponse } from "./http-error";
import { parseNewTask, type NewTask } from "./validate";

interface Task extends NewTask {
  id: number;
  done: boolean;
}

const tasks = new Map<number, Task>();
let nextId = 1;

async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    throw new HttpError(
      400,
      "The body is not valid JSON",
    );
  }
}

function findTask(id: string): Task {
  const task = tasks.get(Number(id));
  if (!task) throw new HttpError(404, "Task not found");
  return task;
}

const server = Bun.serve({
  port: 0,
  maxRequestBodySize: 100 * 1024, // 100 KB
  routes: {
    "/api/tasks": {
      GET: () => Response.json([...tasks.values()]),
      POST: async (req) => {
        const result = parseNewTask(await readJson(req));
        if (!result.ok) {
          throw new HttpError(
            422,
            "Invalid task",
            result.errors,
          );
        }
        const id = nextId++;
        const task = { id, done: false, ...result.value };
        tasks.set(id, task);
        return Response.json(task, {
          status: 201,
          headers: { Location: `/api/tasks/${id}` },
        });
      },
    },
    "/api/tasks/:id": {
      GET: (req) =>
        Response.json(findTask(req.params.id)),
      DELETE: (req) => {
        tasks.delete(findTask(req.params.id).id);
        return new Response(null, { status: 204 });
      },
    },
    "/api/tasks/:id/done": {
      POST: (req) => {
        const task = findTask(req.params.id);
        task.done = true;
        return Response.json(task);
      },
    },
  },
  fetch: () =>
    errorResponse(new HttpError(404, "Not found")),
  error: errorResponse,
});

async function call(
  method: string,
  path: string,
  body?: string,
) {
  const url = new URL(path, server.url);
  const res = await fetch(url, { method, body });
  const text = await res.text();
  console.log(method, path, res.status);
  if (text) console.log("  ", text.slice(0, 52));
}

await call("POST", "/api/tasks", '{"title":"Pay rent"}');
await call("POST", "/api/tasks", '{"title":""}');
await call("POST", "/api/tasks", "oops");
await call("POST", "/api/tasks/1/done");
await call("GET", "/api/tasks/99");
await call("DELETE", "/api/tasks/1");
await server.stop();
