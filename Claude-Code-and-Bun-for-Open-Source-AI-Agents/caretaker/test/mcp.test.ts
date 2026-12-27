import {
  afterEach,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { runAgent } from "../src/agent/loop";
import { connectMcp } from "../src/mcp/client";
import { createMcpServer } from "../src/mcp/server";
import { openMemory } from "../src/memory/store";
import {
  fakeModel,
  lastResults,
  say,
  use,
} from "../src/model/fake";
import { memoryTools } from "../src/tools/memory";

const memory = openMemory(":memory:");
const server = createMcpServer({
  name: "test",
  version: "1.0.0",
  instructions: "",
  tools: memoryTools(memory, { run: "r" }),
});
const rpc = (
  method: string,
  params = {},
  version?: string,
) =>
  server.handle({
    jsonrpc: "2.0",
    id: 7,
    method,
    params: version
      ? {
          ...params,
          _meta: {
            "io.modelcontextprotocol/protocolVersion":
              version,
          },
        }
      : params,
  });

test("the new generation: without a greeting", async () => {
  const answer = await rpc(
    "server/discover",
    {},
    "2026-07-28",
  );
  expect(answer).toMatchObject({
    id: 7,
    result: {
      resultType: "complete",
      supportedVersions: ["2026-07-28"],
    },
  });
  const list = await rpc("tools/list", {}, "2026-07-28");
  const { tools } = list!.result as {
    tools: { name: string }[];
  };
  expect(tools[0]).toMatchObject({
    name: "search_docs",
    annotations: { readOnlyHint: true },
  });
});

test("the previous generation: with a greeting", async () => {
  const hello = await rpc("initialize", {
    protocolVersion: "2025-11-25",
  });
  expect(hello!.result).toMatchObject({
    protocolVersion: "2025-11-25",
  });
  // A notification has no id, and expects no answer
  const silent = await server.handle({
    jsonrpc: "2.0",
    method: "notifications/initialized",
  });
  expect(silent).toBeNull();
});

test("explains which versions it supports", async () => {
  const answer = await rpc(
    "tools/list",
    {},
    "1900-01-01",
  );
  expect(answer!.error).toMatchObject({
    code: -32022,
    data: { requested: "1900-01-01" },
  });
});

test("two types of errors", async () => {
  const unknown = await rpc("tools/call", {
    name: "nothing",
  });
  expect(unknown!.error!.code).toBe(-32602);
  const failed = await rpc("tools/call", {
    name: "read_entry",
    arguments: { id: 0 },
  });
  expect(failed!.result).toMatchObject({ isError: true });
});

let path: string;
let client:
  Awaited<ReturnType<typeof connectMcp>> | undefined;
beforeEach(async () => {
  path = `${await mkdtemp("/tmp/mcp-")}/memory.sqlite`;
  const store = openMemory(path);
  store.save(
    {
      kind: "doc",
      source: "docs/dates.md",
      title: "Dates",
      text: "Dates are stored as text.",
    },
    1,
  );
  store.close();
});
afterEach(() => client?.close());

const connect = (allowed: string[]) =>
  connectMcp({
    prefix: "project",
    command: [
      "bun",
      `${import.meta.dir}/../src/mcp/main.ts`,
    ],
    allowed,
    env: { CARETAKER_MEMORY: path },
  });

test("an agent uses a tool of another process", async () => {
  client = await connect(["search_docs"]);
  const model = fakeModel([
    use("project__search_docs", { words: "dates" }),
    (request) => say(lastResults(request)),
  ]);
  const result = await runAgent({
    model,
    system: "",
    tools: client.tools,
    task: "How are dates stored?",
  });
  expect(result.text).toContain("docs/dates.md");
});

test("only what is allowed is connected", async () => {
  client = await connect([
    "search_docs",
    "save_note",
    "delete",
  ]);
  const names = client.tools.map((t) => t.spec.name);
  expect(names).toEqual(["project__search_docs"]);
});

test("does not wait for a server that has died", async () => {
  const dead = connectMcp({
    prefix: "x",
    command: ["bun", "-e", "process.exit(1)"],
    allowed: [],
  });
  await expect(dead).rejects.toThrow("has closed");
});
