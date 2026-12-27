function connect(
  url: string,
  onMessage: (text: string) => void,
  onResync: () => void,
) {
  let attempts = 0;
  let stopped = false;
  let socket: WebSocket;

  function open() {
    socket = new WebSocket(url);
    socket.onopen = () => {
      attempts = 0;
      onResync(); // ask for everything we may have missed
    };
    socket.onmessage = (event) =>
      onMessage(String(event.data));
    socket.onclose = () => {
      if (stopped) return;
      const base = Math.min(
        30_000,
        100 * 2 ** attempts++,
      );
      const delay = base / 2 + Math.random() * (base / 2);
      setTimeout(open, delay);
    };
  }

  open();
  return () => {
    stopped = true;
    socket.close();
  };
}

let connections = 0;
const server = Bun.serve({
  port: 0,
  fetch: (req, s) =>
    s.upgrade(req) ? undefined : new Response("no"),
  websocket: {
    open(ws) {
      connections++;
      ws.send(`connection ${connections}`);
      if (connections === 1) ws.terminate(); // fail once
    },
    message() {},
  },
});

const url = server.url.href.replace("http", "ws");
const stop = connect(
  url,
  (text) => text.endsWith("2") && console.log(text),
  () => console.log("resync"),
);
await Bun.sleep(500);
stop();
await server.stop(true);
