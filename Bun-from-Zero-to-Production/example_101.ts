import { redis } from "bun";

async function allow(
  client: string,
  limit: number,
  seconds: number,
) {
  const period = Math.floor(Date.now() / 1000 / seconds);
  const key = `rate:${client}:${period}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, seconds);
  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
  };
}

const client = `test-${crypto.randomUUID()}`;
for (let i = 1; i <= 4; i++) {
  const { allowed, remaining } = await allow(
    client,
    3,
    3600,
  );
  console.log(
    `request ${i}:`,
    allowed ? "ok" : "429",
    remaining,
  );
}
redis.close();
