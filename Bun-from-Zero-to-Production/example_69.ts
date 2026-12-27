// A service that fails twice and then works
let calls = 0;
const service = Bun.serve({
  port: 0,
  fetch() {
    calls++;
    if (calls < 3)
      return new Response("busy", { status: 503 });
    return Response.json({ rate: 1.08 });
  },
});

async function getJson(
  url: URL,
  attempts = 4,
): Promise<unknown> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(2000),
    });
    if (res.ok) return res.json();

    const temporary =
      res.status >= 500 || res.status === 429;
    if (!temporary || attempt >= attempts) {
      throw new Error(`Service answered ${res.status}`);
    }
    const delay = 50 * 2 ** attempt;
    console.log(
      `attempt ${attempt}: ${res.status}, retrying`,
    );
    await Bun.sleep(delay);
  }
}

console.log(await getJson(service.url));
await service.stop();
