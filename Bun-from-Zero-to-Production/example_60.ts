const server = Bun.serve({
  port: 0,
  routes: {
    "/": new Response("Welcome"),
    "/health": () => Response.json({ ok: true }),
    "/hello/:name": (req) =>
      new Response(`Hello, ${req.params.name}`),
    "/tasks": {
      GET: () => Response.json([]),
      POST: () => new Response(null, { status: 201 }),
    },
  },
  fetch() {
    return new Response("Not found", { status: 404 });
  },
});

async function show(path: string, init?: RequestInit) {
  const res = await fetch(
    new URL(path, server.url),
    init,
  );
  const method = init?.method ?? "GET";
  console.log(method, path, res.status, await res.text());
}

await show("/");
await show("/health");
await show("/hello/Ana%20Ruiz");
await show("/tasks", { method: "POST" });
await show("/other");
await server.stop();
