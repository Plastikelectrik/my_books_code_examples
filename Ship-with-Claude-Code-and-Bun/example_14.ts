const server = Bun.serve({
  port: 0, // any free port
  routes: {
    "/": new Response("home"),
    "/hello/:name": (req) =>
      new Response(`hello, ${req.params.name}`),
    "/sum": {
      POST: async (req) => {
        const numbers = (await req.json()) as number[];
        return Response.json({ sum: numbers.length });
      },
    },
  },
  fetch: () => new Response("not found", { status: 404 }),
});

const get = async (path: string, init?: RequestInit) => {
  const res = await fetch(
    new URL(path, server.url),
    init,
  );
  console.log(res.status, await res.text());
};
await get("/");
await get("/hello/Ada");
await get("/sum", { method: "POST", body: "[2, 3, 4]" });
await get("/sum");
await server.stop();
