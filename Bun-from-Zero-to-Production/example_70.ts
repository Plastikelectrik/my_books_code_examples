const server = Bun.serve({
  port: 0,
  routes: {
    "/slow": async () => {
      await Bun.sleep(150);
      return new Response("finished anyway");
    },
  },
});

process.on("SIGTERM", async () => {
  console.log(
    "stopping; pending:",
    server.pendingRequests,
  );
  await server.stop();
  console.log("server closed");
});

const answer = fetch(new URL("/slow", server.url));
await Bun.sleep(50);
process.kill(process.pid, "SIGTERM"); // simulate it
console.log(await (await answer).text());
