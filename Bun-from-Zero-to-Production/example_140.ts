import { AsyncLocalStorage } from "node:async_hooks";

type Fields = Record<string, unknown>;
const context = new AsyncLocalStorage<Fields>();

export function log(
  level: string,
  msg: string,
  extra?: Fields,
) {
  const entry = {
    level,
    msg,
    ...context.getStore(),
    ...extra,
  };
  console.log(JSON.stringify(entry));
}

async function loadTasks() {
  await Bun.sleep(5);
  log("debug", "loaded", { rows: 2 });
  return ["a", "b"];
}

const server = Bun.serve({
  port: 0,
  fetch(req) {
    const requestId =
      req.headers.get("x-request-id") ?? "none";
    return context.run({ requestId }, async () => {
      const tasks = await loadTasks();
      log("info", "request", { status: 200 });
      return Response.json(tasks);
    });
  },
});

await Promise.all(
  ["r1", "r2"].map((id) =>
    fetch(server.url, {
      headers: { "x-request-id": id },
    }),
  ),
);
await server.stop();
