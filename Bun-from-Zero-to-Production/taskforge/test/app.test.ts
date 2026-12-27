import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { createApp } from "../src/server/app";
import { openDatabase } from "../src/server/db";

const PASSWORD = "three green umbrellas";
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  const db = openDatabase(":memory:");
  app = createApp({ db, port: 0, secureCookies: false });
});
afterEach(() => app.server.stop(true));

class Client {
  cookie = "";

  async send(
    method: string,
    path: string,
    body?: object,
  ) {
    const url = new URL(`/api${path}`, app.server.url);
    const res = await fetch(url, {
      method,
      headers: { Cookie: this.cookie },
      body: body && JSON.stringify(body),
    });
    const cookie = res.headers.get("set-cookie");
    if (cookie) this.cookie = cookie.split(";")[0]!;
    const text = await res.text();
    return {
      status: res.status,
      data: text ? JSON.parse(text) : null,
    };
  }
}

async function signUp(email: string) {
  const client = new Client();
  const body = { email, password: PASSWORD };
  await client.send("POST", "/register", body);
  expect(
    (await client.send("POST", "/login", body)).status,
  ).toBe(204);
  return client;
}

async function withProject() {
  const ana = await signUp("ana@example.com");
  const { data } = await ana.send("POST", "/projects", {
    name: "Website",
  });
  return { ana, path: `/projects/${data.id}` };
}

test("a wrong password is rejected", async () => {
  await signUp("ana@example.com");
  const res = await new Client().send("POST", "/login", {
    email: "ana@example.com",
    password: "three red umbrellas",
  });
  expect(res.status).toBe(401);
});

test("logging out ends the server session", async () => {
  const ana = await signUp("ana@example.com");
  const stolen = ana.cookie;
  await ana.send("POST", "/logout");

  ana.cookie = stolen;
  expect(
    (await ana.send("GET", "/projects")).status,
  ).toBe(401);
});

test("members can add, finish, and delete tasks", async () => {
  const { ana, path } = await withProject();
  const { data: task } = await ana.send(
    "POST",
    `${path}/tasks`,
    {
      title: "  Write the copy ",
    },
  );
  expect(task).toEqual({
    id: 1,
    title: "Write the copy",
    done: false,
  });

  await ana.send("PATCH", "/tasks/1", { done: true });
  const list = await ana.send("GET", `${path}/tasks`);
  expect(list.data).toMatchObject([
    { id: 1, done: true },
  ]);

  await ana.send("DELETE", "/tasks/1");
  const empty = await ana.send("GET", `${path}/tasks`);
  expect(empty.data).toEqual([]);
});

test("strangers cannot see or touch a project", async () => {
  const { ana, path } = await withProject();
  await ana.send("POST", `${path}/tasks`, {
    title: "Secret",
  });

  const eve = await signUp("eve@example.com");
  const attacks = [
    eve.send("GET", `${path}/tasks`),
    eve.send("POST", `${path}/tasks`, { title: "Hi" }),
    eve.send("POST", `${path}/members`, {
      email: "eve@example.com",
    }),
    eve.send("PATCH", "/tasks/1", { done: true }),
    eve.send("DELETE", "/tasks/1"),
  ];
  for (const res of await Promise.all(attacks)) {
    expect(res.status).toBe(404);
  }
  const { data } = await ana.send("GET", `${path}/tasks`);
  expect(data).toEqual([
    { id: 1, title: "Secret", done: false },
  ]);
});

test("requests from another site are rejected", async () => {
  const { ana } = await withProject();
  const url = new URL("/api/projects", app.server.url);
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Cookie: ana.cookie,
      Origin: "https://evil.example",
    },
    body: '{"name":"Forged"}',
  });
  expect(res.status).toBe(403);
});

test("too many attempts are blocked", async () => {
  const client = new Client();
  const body = {
    email: "ana@example.com",
    password: PASSWORD,
  };
  const statuses: number[] = [];
  for (let i = 0; i < 11; i++) {
    statuses.push(
      (await client.send("POST", "/login", body)).status,
    );
  }
  expect(statuses.slice(0, 10)).toEqual(
    Array(10).fill(401),
  );
  expect(statuses[10]).toBe(429);
});

test("other members are notified of a change", async () => {
  const { ana, path } = await withProject();
  const leo = await signUp("leo@example.com");
  await ana.send("POST", `${path}/members`, {
    email: "leo@example.com",
  });

  const url = new URL(`/api${path}/live`, app.server.url);
  url.protocol = "ws:";
  // Bun accepts headers here. Browsers do not, and the "dom"
  // types describe browsers, so we ask for Bun's own version.
  const socket = new WebSocket(url, {
    headers: { Cookie: leo.cookie },
  } as Bun.WebSocketOptions as never);
  await new Promise(
    (resolve) => (socket.onopen = resolve),
  );
  const message = new Promise<string>((resolve) => {
    socket.onmessage = (event) =>
      resolve(String(event.data));
  });

  await ana.send("POST", `${path}/tasks`, {
    title: "Hello, Leo",
  });
  expect(await message).toBe("changed");
  const { data } = await leo.send("GET", `${path}/tasks`);
  expect(data[0].title).toBe("Hello, Leo");
  socket.close();
});
