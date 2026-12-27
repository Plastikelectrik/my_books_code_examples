// The old application, whatever it is
const old = Bun.serve({
  port: 0,
  fetch: (req) =>
    new Response(`old: ${new URL(req.url).pathname}`),
});

const server = Bun.serve({
  port: 0,
  routes: {
    "/api/health": Response.json({ ok: true }), // migrated
  },
  async fetch(req) {
    const url = new URL(req.url);
    const target = new URL(
      url.pathname + url.search,
      old.url,
    );
    return fetch(target, {
      method: req.method,
      headers: req.headers,
      body: req.body,
      redirect: "manual",
    });
  },
});

for (const path of ["/api/health", "/api/users?page=2"]) {
  const res = await fetch(new URL(path, server.url));
  console.log(path, "->", await res.text());
}
await server.stop();
await old.stop();
