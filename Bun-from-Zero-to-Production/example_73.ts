interface Client {
  user: string;
  since: number;
}

const TOKENS = new Map([["secret-ana", "Ana"]]);
const ORIGINS = new Set(["http://localhost"]);

const server = Bun.serve({
  port: 0,
  routes: {
    "/ws": (req, server) => {
      const origin = req.headers.get("origin");
      if (origin && !ORIGINS.has(origin)) {
        return new Response("Forbidden", { status: 403 });
      }
      const user = TOKENS.get(
        req.cookies.get("token") ?? "",
      );
      if (!user) {
        return new Response("Unauthorized", {
          status: 401,
        });
      }
      const data = { user, since: Date.now() };
      if (server.upgrade(req, { data })) return;
      return new Response("Expected WebSocket", {
        status: 426,
      });
    },
  },
  websocket: {
    data: {} as Client, // gives ws.data its type
    open(ws) {
      ws.send(`Welcome, ${ws.data.user}`);
    },
    message() {},
  },
});

const http = new URL("/ws", server.url);
const evil = { Origin: "https://evil.example" };
console.log((await fetch(http)).status);
console.log(
  (await fetch(http, { headers: evil })).status,
);

const url = new URL(http);
url.protocol = "ws:";
const socket = new WebSocket(url, {
  headers: { Cookie: "token=secret-ana" },
});
socket.onmessage = (event) => {
  console.log(event.data);
  socket.close();
};
await new Promise(
  (resolve) => (socket.onclose = resolve),
);
await server.stop(true);
