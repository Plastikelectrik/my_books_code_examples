import { redis } from "bun";

async function cached<T>(
  key: string,
  seconds: number,
  load: () => Promise<T>,
): Promise<T> {
  try {
    const hit = await redis.get(key);
    if (hit !== null) return JSON.parse(hit) as T;
  } catch (error) {
    // A broken cache must not break the application
    console.error("cache read failed", error);
  }
  const value = await load();
  redis
    .set(key, JSON.stringify(value), "EX", seconds)
    .catch((error) =>
      console.error("cache write failed", error),
    );
  return value;
}

let queries = 0;
async function slowReport() {
  queries++;
  await Bun.sleep(50); // an expensive query
  return { open: 12, done: 30 };
}

await redis.del("report:7");
console.log(await cached("report:7", 60, slowReport));
await Bun.sleep(10);
console.log(await cached("report:7", 60, slowReport));
console.log("queries executed:", queries);
redis.close();
