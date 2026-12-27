const server = Bun.serve({
  port: 0,
  routes: {
    "/visit": (req) => {
      const visits =
        Number(req.cookies.get("visits") ?? 0) + 1;
      req.cookies.set("visits", String(visits), {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30,
      });
      return new Response(`Visit number ${visits}`);
    },
  },
});

const url = new URL("/visit", server.url);
const first = await fetch(url);
console.log(await first.text());
for (const part of first.headers
  .get("set-cookie")!
  .split("; ")) {
  console.log("  ", part);
}

const second = await fetch(url, {
  headers: { Cookie: "visits=1" },
});
console.log(await second.text());
await server.stop();
