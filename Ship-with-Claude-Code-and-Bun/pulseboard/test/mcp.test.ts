import {
  afterAll,
  beforeAll,
  expect,
  test,
} from "bun:test";
import { openDatabase } from "../src/db/open";
import { createStore } from "../src/db/store";

const path = `/tmp/mcp-${crypto.randomUUID()}.sqlite`;
let server: Bun.Subprocess<"pipe", "pipe", "inherit">;
let lines: AsyncIterator<string>;

async function* readLines(
  stream: ReadableStream<Uint8Array>,
) {
  let rest = "";
  const decoder = new TextDecoder();
  for await (const chunk of stream) {
    rest += decoder.decode(chunk, { stream: true });
    const parts = rest.split("\n");
    rest = parts.pop()!;
    yield* parts;
  }
}

let id = 0;
async function ask(method: string, params: object = {}) {
  const message = {
    jsonrpc: "2.0",
    id: ++id,
    method,
    params,
  };
  void server.stdin.write(`${JSON.stringify(message)}\n`);
  await server.stdin.flush();
  return JSON.parse((await lines.next()).value);
}
const call = async (name: string, args = {}) =>
  (await ask("tools/call", { name, arguments: args }))
    .result;

beforeAll(() => {
  const db = openDatabase(path);
  const store = createStore(db);
  const url = "https://secret.example/";
  const shop = store.addMonitor({
    ...{ name: "Shop", url, intervalSec: 60 },
  })!;
  const at = Date.UTC(2027, 0, 15, 9);
  const incident = store.startIncident(
    shop.id,
    at,
    "HTTP 503",
  );
  store.endIncident(incident.id, at + 600_000);
  db.close();

  server = Bun.spawn(["bun", "tools/mcp.ts"], {
    env: { ...process.env, DB_PATH: path },
    stdin: "pipe",
    stdout: "pipe",
    stderr: "inherit",
  });
  lines = readLines(server.stdout);
});
afterAll(() => server.kill());

test("introduces itself and lists its tools", async () => {
  const hello = await ask("initialize");
  expect(hello.result.serverInfo.name).toBe("pulseboard");
  const { result } = await ask("tools/list");
  const names = result.tools.map(
    (t: { name: string }) => t.name,
  );
  expect(names).toEqual([
    "list_monitors",
    "list_incidents",
  ]);
});

test("answers without revealing the URL", async () => {
  const { content } = await call("list_incidents");
  expect(JSON.parse(content[0].text)).toEqual([
    {
      monitor: "Shop",
      reason: "HTTP 503",
      startedAt: "2027-01-15T09:00:00.000Z",
      endedAt: "2027-01-15T09:10:00.000Z",
    },
  ]);
  const monitors = await call("list_monitors");
  expect(monitors.content[0].text).not.toContain(
    "secret",
  );
});

test("bad calls are explained", async () => {
  const bad = await call("list_incidents", {
    limit: 500,
  });
  expect(bad.isError).toBe(true);
  expect(bad.content[0].text).toContain("from 1 to 50");
  expect((await call("toString")).isError).toBe(true);
  expect((await ask("nothing")).error.code).toBe(-32601);
  expect((await ask("ping")).result).toEqual({});
});
