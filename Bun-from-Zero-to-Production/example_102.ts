import { RedisClient } from "bun";

const url = Bun.env.REDIS_URL ?? "redis://localhost:6379";

async function startCopy(name: string) {
  // A connection that listens cannot do anything else
  const listener = new RedisClient(url);
  const sender = new RedisClient(url);
  await listener.connect();

  await listener.subscribe("board", (message) => {
    // In a real server: server.publish("board", message)
    console.log(`copy ${name} delivers: ${message}`);
  });

  return {
    announce: (text: string) =>
      sender.publish("board", text),
    close() {
      listener.close();
      sender.close();
    },
  };
}

const a = await startCopy("A");
const b = await startCopy("B");

await a.announce("task 7 completed");
await Bun.sleep(50);
a.close();
b.close();
