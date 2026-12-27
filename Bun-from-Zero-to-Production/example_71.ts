const server = Bun.serve({
  port: 0,
  routes: {
    "/progress": (req, server) => {
      server.timeout(req, 0); // the stream may be quiet

      async function* events() {
        for (const percent of [0, 50, 100]) {
          const data = JSON.stringify({ percent });
          yield `event: progress\ndata: ${data}\n\n`;
          await Bun.sleep(20);
        }
      }

      return new Response(events(), {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
        },
      });
    },
  },
});

const res = await fetch(new URL("/progress", server.url));
const decoder = new TextDecoder();
for await (const chunk of res.body!) {
  console.log(decoder.decode(chunk).trim().split("\n"));
}
await server.stop();
