const server = Bun.serve({
  port: 0,
  routes: {
    "/ws": (req, server) => {
      if (server.upgrade(req)) return; // Bun has answered
      return new Response("Expected WebSocket", {
        status: 426,
      });
    },
  },
  websocket: {
    open: () => console.log("server: opened"),
    message(ws, message) {
      ws.send(`echo: ${message}`);
    },
    close: (_ws, code) =>
      console.log("server: closed", code),
  },
});

const url = new URL("/ws", server.url);
url.protocol = "ws:";
const socket = new WebSocket(url);

socket.onopen = () => socket.send("hello");
socket.onmessage = (event) => {
  console.log("client:", event.data);
  socket.close(1000);
};

await new Promise(
  (resolve) => (socket.onclose = resolve),
);
await server.stop(true);
