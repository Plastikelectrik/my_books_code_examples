import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { createApp } from "../src/app";
import { openDatabase } from "../src/db/open";
import { createStore, type Store } from "../src/db/store";

const TOKEN = "test-token";
let app: ReturnType<typeof createApp>;
let store: Store;

beforeEach(() => {
  store = createStore(openDatabase(":memory:"));
  app = createApp({ store, adminToken: TOKEN, port: 0 });
});
afterEach(() => app.stop(true));

async function call(
  method: string,
  path: string,
  body?: unknown,
  token: string | null = TOKEN,
) {
  const headers = new Headers();
  if (token)
    headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(new URL(path, app.url), {
    method,
    headers,
    body:
      typeof body === "string"
        ? body
        : JSON.stringify(body),
  });
  const text = await res.text();
  const isJson = res.headers
    .get("content-type")
    ?.includes("application/json");
  return {
    status: res.status,
    data: isJson ? JSON.parse(text) : text,
  };
}

const shop = {
  name: "Shop",
  url: "https://shop.example",
};

test("creates, lists, and deletes a monitor", async () => {
  const created = await call(
    "POST",
    "/api/monitors",
    shop,
  );
  expect(created.status).toBe(201);
  expect(created.data).toEqual({
    id: 1,
    name: "Shop",
    url: "https://shop.example/",
    intervalSec: 60,
  });

  const list = await call("GET", "/api/monitors");
  expect(list.data).toHaveLength(1);

  const path = "/api/monitors/1";
  expect((await call("DELETE", path)).status).toBe(204);
  expect((await call("DELETE", path)).status).toBe(404);
});

test.each([
  ["GET", "/api/monitors"],
  ["POST", "/api/monitors"],
  ["DELETE", "/api/monitors/1"],
])("%s %s needs the token", async (method, path) => {
  store.addMonitor({ ...shop, intervalSec: 60 });
  for (const token of [null, "wrong", `${TOKEN}x`]) {
    const body = method === "POST" ? shop : undefined;
    const res = await call(method, path, body, token);
    expect(res.status).toBe(401);
  }
  expect(store.countMonitors()).toBe(1);
});

test("the public status hides the URLs", async () => {
  await call("POST", "/api/monitors", shop);
  const res = await call(
    "GET",
    "/api/status",
    undefined,
    null,
  );
  expect(res.status).toBe(200);
  expect(res.data.monitors).toHaveLength(1);
  expect(JSON.stringify(res.data)).not.toContain(
    "shop.example",
  );
});

test.each([
  [{ ...shop, name: " " }, "name"],
  [{ ...shop, name: "x".repeat(81) }, "name"],
  [{ ...shop, url: "shop.example" }, "url"],
  [{ ...shop, url: "ftp://shop.example" }, "url"],
  [{ ...shop, url: "https://me:pw@shop.example" }, "url"],
  [{ ...shop, intervalSec: 29 }, "intervalSec"],
  [{ ...shop, intervalSec: 3601 }, "intervalSec"],
  [{ ...shop, intervalSec: "60" }, "intervalSec"],
  [null, "body"],
])("refuses invalid data %#", async (body, field) => {
  const res = await call("POST", "/api/monitors", body);
  expect(res.status).toBe(422);
  expect(res.data.error).toContain(field);
});

test("refuses broken JSON and repeated URLs", async () => {
  const broken = await call(
    "POST",
    "/api/monitors",
    "{oops",
  );
  expect(broken.status).toBe(400);

  await call("POST", "/api/monitors", shop);
  const again = await call("POST", "/api/monitors", {
    name: "Other name",
    url: "https://SHOP.example/#top",
  });
  expect(again.status).toBe(409);
});
