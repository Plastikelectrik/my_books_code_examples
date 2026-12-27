import { Database } from "bun:sqlite";
import { createStore } from "../src/db/store";

const path = process.env.DB_PATH ?? "pulseboard.sqlite";
const db = new Database(path, {
  readonly: true,
  strict: true,
});
const store = createStore(db);

interface Tool {
  description: string;
  inputSchema: object;
  run(input: Record<string, unknown>): unknown;
}

const iso = (time: number | null) =>
  time === null ? null : new Date(time).toISOString();

const TOOLS: Record<string, Tool> = {
  list_monitors: {
    description:
      "Monitored services: state, and uptime (0 to 1) in 24 h",
    inputSchema: { type: "object", properties: {} },
    run: () => store.statuses(Date.now() - 86_400_000),
  },
  list_incidents: {
    description:
      "Latest outages, newest first. endedAt null: still down",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 50,
        },
      },
    },
    run: ({ limit = 10 }) => {
      const n = Number(limit);
      if (!Number.isInteger(n) || n < 1 || n > 50) {
        throw new Error(
          "limit must be an integer from 1 to 50",
        );
      }
      return store.recentIncidents(n).map((incident) => ({
        monitor: incident.name,
        reason: incident.reason,
        startedAt: iso(incident.startedAt),
        endedAt: iso(incident.endedAt),
      }));
    },
  },
};

interface Params {
  name?: string;
  arguments?: Record<string, unknown>;
}

function callTool(params: Params) {
  const { name = "" } = params;
  const tool = Object.hasOwn(TOOLS, name)
    ? TOOLS[name]
    : null;
  const reply = (text: string, isError = false) => ({
    content: [{ type: "text", text }],
    isError,
  });
  if (!tool) return reply("Unknown tool", true);
  try {
    const result = tool.run(params.arguments ?? {});
    return reply(JSON.stringify(result, null, 1));
  } catch (error) {
    // The model reads this, and can correct its call
    return reply((error as Error).message, true);
  }
}

function handle(method: string, params: Params = {}) {
  switch (method) {
    case "initialize":
      return {
        protocolVersion: "2025-11-25",
        capabilities: { tools: {} },
        serverInfo: {
          name: "pulseboard",
          version: "1.0.0",
        },
      };
    case "ping":
      return {};
    case "tools/list":
      return {
        tools: Object.entries(TOOLS).map(
          ([name, tool]) => ({
            name,
            description: tool.description,
            inputSchema: tool.inputSchema,
            annotations: { readOnlyHint: true },
          }),
        ),
      };
    case "tools/call":
      return callTool(params);
  }
}

for await (const line of console) {
  if (!line.trim()) continue;
  const { id, method, params } = JSON.parse(line);
  if (id === undefined) continue; // a notification: no answer
  const result = handle(method, params);
  const answer = result
    ? { result }
    : {
        error: {
          code: -32601,
          message: "Method not found",
        },
      };
  console.log(
    JSON.stringify({ jsonrpc: "2.0", id, ...answer }),
  );
}
