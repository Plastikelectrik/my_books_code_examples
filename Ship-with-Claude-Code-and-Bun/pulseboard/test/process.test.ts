import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";

function start(env: Record<string, string>) {
  return Bun.spawn(["bun", "src/main.ts"], {
    env: { PATH: process.env.PATH!, PORT: "0", ...env },
    stdout: "pipe",
    stderr: "pipe",
  });
}

test.each([
  ["without a token", {}, "ADMIN_TOKEN"],
  [
    "short token",
    { ADMIN_TOKEN: "abc" },
    "24 characters",
  ],
  [
    "webhook without a secret",
    {
      ADMIN_TOKEN: "x".repeat(24),
      WEBHOOK_URL: "https://hooks.example/",
    },
    "WEBHOOK_SECRET",
  ],
])(
  "refuses to start: %s",
  async (_name, env, message) => {
    const app = start(env as Record<string, string>);
    expect(await app.exited).toBe(1);
    expect(await app.stderr.text()).toContain(message);
  },
);

test("starts, answers, and closes when asked", async () => {
  const dir = await mkdtemp("/tmp/pulse-");
  const app = start({
    ADMIN_TOKEN: "x".repeat(24),
    DB_PATH: `${dir}/test.sqlite`,
  });
  const { value } = await app.stdout.getReader().read();
  const text = new TextDecoder().decode(value);
  const url = /http:\S+/.exec(text)![0];

  const page = await fetch(url);
  expect(page.status).toBe(200);
  const res = await fetch(new URL("/api/monitors", url), {
    headers: {
      Authorization: `Bearer ${"x".repeat(24)}`,
    },
  });
  expect(await res.json()).toEqual([]);

  app.kill("SIGTERM");
  expect(await app.exited).toBe(0);
});
