import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { createApp } from "../src/app";
import { openDatabase } from "../src/db/open";
import { createStore, type Store } from "../src/db/store";
import {
  createBoard,
  type Board,
} from "../src/page/board";
import { percent } from "../src/page/render";

let store: Store;
let board: Board;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  store = createStore(openDatabase(":memory:"));
  board = createBoard(store);
  app = createApp({
    store,
    board,
    adminToken: "t",
    port: 0,
  });
});
afterEach(async () => {
  board.close();
  await app.stop(true);
});

const add = (name: string) =>
  store.addMonitor({
    name,
    url: `https://${Bun.hash(name)}.example/`,
    intervalSec: 60,
  })!;

test("names are escaped", async () => {
  add("<script>alert(1)</script>");
  const page = await (await fetch(app.url)).text();
  expect(page).toContain("&lt;script&gt;alert(1)");
  expect(page).not.toContain("<script>alert");
});

test("the heading counts the services down", async () => {
  const text = async () => (await fetch(app.url)).text();
  expect(await text()).toContain("No monitors yet");
  const shop = add("Shop");
  expect(await text()).toContain(
    "All systems operational",
  );
  store.startIncident(shop.id, Date.now(), "HTTP 503");
  const page = await text();
  expect(page).toContain("1 service down");
  expect(page).toContain("ongoing");
});

test("no inline code, and a strict policy", async () => {
  const res = await fetch(app.url);
  const policy = res.headers.get(
    "content-security-policy",
  );
  expect(policy).toContain("default-src 'none'");
  expect(policy).not.toContain("unsafe");
  expect(await res.text()).not.toMatch(/ style=| on\w+=/);
});

test("viewers receive the changes", async () => {
  const stream = await fetch(new URL("/live", app.url));
  const reader = stream
    .body!.pipeThrough(new TextDecoderStream())
    .getReader();
  const next = async () => (await reader.read()).value;

  expect(await next()).toContain("No monitors yet");
  add("Shop");
  board.refresh();
  expect(await next()).toContain("Shop");

  board.refresh(); // nothing new: nothing is sent
  add("Blog");
  board.refresh();
  expect(await next()).toContain("Blog");
  await reader.cancel();
});

test.each([
  [null, "–"],
  [1, "100.00%"],
  [0.99996, "99.99%"],
  [0, "0.00%"],
])("uptime %p is shown as %s", (share, text) => {
  expect(percent(share)).toBe(text);
});
