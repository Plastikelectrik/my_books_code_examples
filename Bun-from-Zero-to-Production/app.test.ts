import { Database } from "bun:sqlite";
import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { createApp } from "./app";

let app: ReturnType<typeof createApp>;

beforeEach(() => {
  const db = new Database(":memory:", { strict: true });
  db.run(
    "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT)",
  );
  app = createApp(db);
});

afterEach(() => app.stop(true));

const post = (body: string) =>
  fetch(new URL("/tasks", app.url), {
    method: "POST",
    body,
  });

test("creates a task and lists it", async () => {
  const created = await post('{"title":"  Test  "}');
  expect(created.status).toBe(201);
  expect(await created.json()).toEqual({
    id: 1,
    title: "Test",
  });

  const list = await fetch(new URL("/tasks", app.url));
  expect(await list.json()).toHaveLength(1);
});

test.each(["{}", '{"title":"   "}', "not json", "null"])(
  "rejects %s",
  async (body) => {
    const res = await post(body);
    expect(res.status).toBe(422);
  },
);
