import { expect, test } from "bun:test";
import { startBridge, translate } from "../fleet/bridge";

const alert = (
  name: string,
  status = "firing",
  more = {},
) => ({
  status,
  labels: {
    alertname: name,
    cluster: "staging",
    namespace: "shop",
    ...more,
  },
  annotations: {},
});

test("thirty pods are one event", () => {
  const alerts = Array.from({ length: 30 }, (_, i) =>
    alert("KubePodCrashLooping", "firing", {
      pod: `api-${i}`,
    }),
  );
  expect(translate({ alerts })).toEqual([
    {
      type: "alert.pods",
      fields: { cluster: "staging", namespace: "shop" },
    },
  ]);
});

test("the solved and the unknown wake nobody", () => {
  const alerts = [
    alert("KubePodCrashLooping", "resolved"),
    alert("SomethingElse"),
    alert("constructor"),
  ];
  expect(translate({ alerts })).toEqual([]);
  expect(translate({})).toEqual([]);
});

test("if the crew does not answer, it says so", async () => {
  let status = 202;
  const seen: string[] = [];
  const crew = Bun.serve({
    port: 0,
    async fetch(request) {
      seen.push(request.headers.get("x-signature") ?? "");
      return new Response(null, { status });
    },
  });
  const bridge = startBridge({
    token: "t",
    crew: crew.url.href,
    secret: "s",
    port: 0,
  });
  const send = (token: string) =>
    fetch(bridge.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        alerts: [alert("KubePodNotReady")],
      }),
    });
  expect((await send("other")).status).toBe(401);
  expect((await send("t")).status).toBe(204);
  status = 500;
  expect((await send("t")).status).toBe(502);
  expect(seen).toHaveLength(2);
  expect(seen[0]).toMatch(/^[0-9a-f]{64}$/);
  await Promise.all([crew.stop(true), bridge.stop(true)]);
});
