import {
  parseClientMessage,
  type ClientMessage,
  type ServerMessage,
} from "./protocol";

const tasks = new Map<
  number,
  { title: string; done: boolean }
>();
let nextId = 1;

function apply(
  msg: ClientMessage,
  user: string,
): ServerMessage {
  switch (msg.type) {
    case "task.add": {
      const id = nextId++;
      tasks.set(id, { title: msg.title, done: false });
      return { type: "task.added", id, title: msg.title };
    }
    case "task.done": {
      const task = tasks.get(msg.id);
      if (!task)
        return { type: "error", message: "No such task" };
      task.done = true;
      return {
        type: "task.completed",
        id: msg.id,
        by: user,
      };
    }
  }
}

const server = Bun.serve({
  port: 0,
  routes: {
    "/ws/:user": (req, server) => {
      const data = { user: req.params.user };
      if (server.upgrade(req, { data })) return;
      return new Response(null, { status: 426 });
    },
  },
  websocket: {
    data: {} as { user: string },
    maxPayloadLength: 16 * 1024,
    open: (ws) => void ws.subscribe("board"),
    message(ws, raw) {
      const msg = parseClientMessage(raw);
      const answer: ServerMessage = msg
        ? apply(msg, ws.data.user)
        : { type: "error", message: "Unknown message" };

      const text = JSON.stringify(answer);
      if (answer.type === "error") ws.send(text);
      else server.publish("board", text);
    },
  },
});

async function join(user: string) {
  const url = new URL(`/ws/${user}`, server.url);
  url.protocol = "ws:";
  const socket = new WebSocket(url);
  socket.onmessage = (e) =>
    console.log(`${user} <- ${e.data}`);
  await new Promise(
    (resolve) => (socket.onopen = resolve),
  );
  return socket;
}

const ana = await join("ana");
const leo = await join("leo");

ana.send(
  JSON.stringify({ type: "task.add", title: "Demo" }),
);
await Bun.sleep(30);
leo.send(JSON.stringify({ type: "task.done", id: 1 }));
await Bun.sleep(30);
leo.send("nonsense");
await Bun.sleep(30);
await server.stop(true);
