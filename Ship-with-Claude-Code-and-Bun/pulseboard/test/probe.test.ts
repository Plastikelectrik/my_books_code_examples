import { afterAll, expect, test } from "bun:test";
import { createProbe } from "../src/monitor/probe";

const server = Bun.serve({
  port: 0,
  routes: {
    "/ok": new Response("fine"),
    "/moved": Response.redirect("/ok", 302),
    "/broken": new Response("oops", { status: 500 }),
    "/slow": async () => {
      await Bun.sleep(1000);
      return new Response("finally");
    },
  },
});
afterAll(() => server.stop(true));

const probe = createProbe(100);
const visit = (path: string) =>
  probe(`${server.url}${path}`);

test.each([
  ["ok", true, 200, null],
  ["moved", true, 302, null],
  ["broken", false, 500, "HTTP 500"],
  ["missing", false, 404, "HTTP 404"],
  ["slow", false, null, "No answer in 0.1 seconds"],
])("/%s", async (path, ok, statusCode, reason) => {
  const result = await visit(path);
  expect(result).toMatchObject({
    ok,
    statusCode,
    reason,
  });
});

test("nobody is listening", async () => {
  const result = await probe("http://localhost:1/");
  expect(result.ok).toBe(false);
  expect(result.reason).toBe("Connection refused");
});
