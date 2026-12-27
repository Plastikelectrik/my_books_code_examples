const server = Bun.serve({
  port: 0,
  routes: {
    "/projects/:id/tasks": {
      POST: async (req) => {
        const url = new URL(req.url);
        return Response.json({
          fromPath: req.params.id,
          fromQuery: url.searchParams.get("notify"),
          fromHeader: req.headers.get("x-client"),
          fromBody: await req.json(),
        });
      },
    },
  },
});

const url = new URL(
  "/projects/7/tasks?notify=yes",
  server.url,
);
const res = await fetch(url, {
  method: "POST",
  headers: { "X-Client": "cli" },
  body: JSON.stringify({ title: "Write docs" }),
});
console.log(await res.json());
await server.stop();
