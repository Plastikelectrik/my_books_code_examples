import { Database } from "bun:sqlite";
import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";

let db: Database;

beforeEach(() => {
  db = new Database(":memory:", { strict: true });
  db.run(
    "CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT)",
  );
});

afterEach(() => db.close());

const add = (title: string) =>
  db
    .query("INSERT INTO tasks (title) VALUES (?)")
    .run(title);
const count = () =>
  db
    .query<{ n: number }, []>(
      "SELECT count(*) n FROM tasks",
    )
    .get()!.n;

test("starts empty", () => {
  expect(count()).toBe(0);
});

test("adds a task", () => {
  add("One");
  expect(count()).toBe(1);
});

test("is not affected by the previous test", () => {
  expect(count()).toBe(0);
});
