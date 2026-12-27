const server = Bun.serve({
  port: 0,
  routes: {
    "/rooms/:room": (req, server) => {
      const data = { room: `room:${req.params.room}` };
      if (server.upgrade(req, { data })) return;
      return new Response(null, { status: 426 });
    },
  },
  websocket: {
    data: {} as { room: string },
    open(ws) {
      ws.subscribe(ws.data.room);
    },
    message(ws, message) {
      // Everyone in the room except the sender
      ws.publish(ws.data.room, message);
    },
  },
});

function connect(name: string, room: string) {
  const url = new URL(`/rooms/${room}`, server.url);
  url.protocol = "ws:";
  const socket = new WebSocket(url);
  socket.onmessage = (e) =>
    console.log(`${name} got: ${e.data}`);
  return new Promise<WebSocket>((resolve) => {
    socket.onopen = () => resolve(socket);
  });
}

const ana = await connect("Ana", "design");
await connect("Leo", "design");
await connect("Mia", "sales");

ana.send("New logo is ready");
await Bun.sleep(50);

// From outside any connection: everyone in the topic
server.publish("room:design", "Meeting in 5 minutes");
await Bun.sleep(50);
console.log(server.subscriberCount("room:design"));
await server.stop(true);
