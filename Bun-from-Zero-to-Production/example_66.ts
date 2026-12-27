type Handler = (
  req: Bun.BunRequest,
) => Response | Promise<Response>;

function withHeaders(handler: Handler): Handler {
  return async (req) => {
    const res = await handler(req);
    res.headers.set("X-Content-Type-Options", "nosniff");
    res.headers.set("Referrer-Policy", "same-origin");
    return res;
  };
}

function withLog(handler: Handler): Handler {
  return async (req) => {
    const res = await handler(req);
    const { pathname } = new URL(req.url);
    console.log(
      `${req.method} ${pathname} -> ${res.status}`,
    );
    return res;
  };
}

const wrap = (handler: Handler) =>
  withLog(withHeaders(handler));

const server = Bun.serve({
  port: 0,
  routes: {
    "/profile": wrap(() =>
      Response.json({ name: "Ana" }),
    ),
  },
});

const res = await fetch(new URL("/profile", server.url));
console.log(res.headers.get("x-content-type-options"));
await server.stop();
