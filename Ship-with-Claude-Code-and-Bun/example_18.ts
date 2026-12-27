const slow = Bun.serve({
  port: 0,
  fetch: async () => {
    await Bun.sleep(500);
    return new Response("at last");
  },
});

try {
  await fetch(slow.url, {
    signal: AbortSignal.timeout(50),
  });
} catch (error) {
  console.log("gave up:", (error as Error).name);
}
await slow.stop(true);

const results = await Promise.allSettled([
  Promise.resolve("fine"),
  Promise.reject(new Error("broken")),
]);
for (const result of results) {
  console.log(
    result.status === "fulfilled"
      ? result.value
      : `failed: ${result.reason.message}`,
  );
}

const from = new Date("2027-01-15T12:00:00Z");
const next = Bun.cron.parse("15 3 * * *", from);
console.log("next cleaning:", next?.toISOString());
