/** Usage: ADMIN_TOKEN=... bun tools/smoke.ts URL */
const base = Bun.argv[2] ?? "http://localhost:3000";
const token = process.env.ADMIN_TOKEN ?? "";
let failures = 0;

async function step(
  name: string,
  check: () => Promise<boolean>,
) {
  let ok = false;
  try {
    ok = await check();
  } catch (error) {
    console.error(`  ${(error as Error).message}`);
  }
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) failures++;
}
const get = (path: string, init: RequestInit = {}) =>
  fetch(new URL(path, base), {
    signal: AbortSignal.timeout(5000),
    ...init,
  });

await step("the process answers", async () => {
  return (await get("/healthz")).ok;
});
await step(
  "the page has its content and policy",
  async () => {
    const res = await get("/");
    const policy = res.headers.get(
      "content-security-policy",
    );
    return (
      (await res.text()).includes("<h2>") &&
      policy !== null
    );
  },
);
await step("the updates arrive", async () => {
  const reader = (await get("/live")).body!.getReader();
  const { value } = await reader.read();
  await reader.cancel();
  return new TextDecoder()
    .decode(value)
    .startsWith("event:");
});
await step("a stranger cannot administer", async () => {
  return (await get("/api/monitors")).status === 401;
});
await step("the administrator can", async () => {
  const headers = { Authorization: `Bearer ${token}` };
  return (await get("/api/monitors", { headers })).ok;
});
await step("private addresses are refused", async () => {
  const res = await get("/api/monitors", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: '{"name":"smoke","url":"http://10.0.0.1/"}',
  });
  return res.status === 422;
});
process.exit(failures > 0 ? 1 : 0);
