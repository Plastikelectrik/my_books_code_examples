import { redis } from "bun";

await redis.set("greeting", "hello");
console.log(await redis.get("greeting"));
console.log(await redis.get("missing"));

// A value that disappears after 60 seconds
await redis.set("code:ana", "493021", "EX", 60);
console.log("seconds left:", await redis.ttl("code:ana"));

// Counters: atomic even with many clients
await redis.del("visits");
await Promise.all(
  [1, 2, 3].map(() => redis.incr("visits")),
);
console.log("visits:", Number(await redis.get("visits")));

redis.close();
