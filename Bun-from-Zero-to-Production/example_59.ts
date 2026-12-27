let closing = false;

async function shutdown(signal: string) {
  if (closing) return; // ignore a second signal
  closing = true;
  console.log(`${signal} received, finishing work`);
  await Bun.sleep(50); // save data, close connections...
  console.log("clean exit");
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

console.log("working");
setInterval(() => {}, 1000); // keep the program alive
