import { type Tool, ToolError } from "../agent/tool";

export interface RpcMessage {
  jsonrpc: "2.0";
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

export interface McpServerOptions {
  name: string;
  version: string;
  /** What the model should know about this server */
  instructions: string;
  tools: Tool[];
}

export const MODERN = "2026-07-28";
export const LEGACY = ["2025-11-25", "2025-06-18"];
const META = "io.modelcontextprotocol";

const CODES = {
  badRequest: -32600,
  noMethod: -32601,
  badParams: -32602,
  internal: -32603,
  badVersion: -32022,
};
class RpcError extends Error {
  constructor(
    readonly code: number,
    message: string,
    readonly data?: unknown,
  ) {
    super(message);
  }
}

export function createMcpServer(
  options: McpServerOptions,
) {
  const { name, version, instructions, tools } = options;
  const byName = new Map(
    tools.map((t) => [t.spec.name, t]),
  );
  const info = { name, version };
  // The same for everybody, and it can be saved for 5 minutes
  const cache = { ttlMs: 300_000, cacheScope: "public" };

  const list = tools.map(({ spec, readOnly }) => ({
    name: spec.name,
    description: spec.description,
    inputSchema: spec.input_schema,
    annotations: { readOnlyHint: readOnly },
  }));

  async function call(params: Record<string, unknown>) {
    const tool = byName.get(String(params.name));
    if (!tool) {
      const message = `Unknown tool: ${params.name}`;
      throw new RpcError(CODES.badParams, message);
    }
    const answer = (text: string, isError: boolean) => ({
      content: [{ type: "text", text }],
      isError,
    });
    try {
      const { signal } = new AbortController();
      const text = await tool.run(
        params.arguments ?? {},
        { signal },
      );
      return answer(text, false);
    } catch (error) {
      // An error that the model can understand is a result
      if (!(error instanceof ToolError)) throw error;
      return answer(error.message, true);
    }
  }

  async function answer(
    message: RpcMessage,
  ): Promise<unknown> {
    const params = message.params ?? {};
    const meta = params._meta as
      Record<string, unknown> | undefined;
    const asked = meta?.[`${META}/protocolVersion`];

    if (asked !== undefined) {
      if (asked !== MODERN) {
        throw new RpcError(
          CODES.badVersion,
          "Unsupported protocol version",
          {
            supported: [MODERN, ...LEGACY],
            requested: asked,
          },
        );
      }
      const complete = { resultType: "complete" };
      switch (message.method) {
        case "server/discover":
          return {
            ...complete,
            ...cache,
            supportedVersions: [MODERN],
            capabilities: { tools: {} },
            instructions,
            _meta: { [`${META}/serverInfo`]: info },
          };
        case "tools/list":
          return { ...complete, ...cache, tools: list };
        case "tools/call":
          return { ...complete, ...(await call(params)) };
      }
    } else {
      switch (message.method) {
        case "initialize": {
          const wanted = String(params.protocolVersion);
          return {
            protocolVersion: LEGACY.includes(wanted)
              ? wanted
              : LEGACY[0],
            capabilities: { tools: {} },
            serverInfo: info,
            instructions,
          };
        }
        case "ping":
          return {};
        case "tools/list":
          return { tools: list };
        case "tools/call":
          return call(params);
      }
    }
    throw new RpcError(
      CODES.noMethod,
      `Unknown method: ${message.method}`,
    );
  }

  return {
    /** Null when the message does not expect an answer */
    async handle(
      message: RpcMessage,
    ): Promise<RpcMessage | null> {
      const { id } = message;
      if (id === undefined || id === null) return null;
      const base = { jsonrpc: "2.0" as const, id };
      try {
        return { ...base, result: await answer(message) };
      } catch (error) {
        if (error instanceof RpcError) {
          const { code, message, data } = error;
          return {
            ...base,
            error: { code, message, data },
          };
        }
        // The details are for our log, not for the client
        console.error(error);
        const { internal: code } = CODES;
        return {
          ...base,
          error: { code, message: "Internal error" },
        };
      }
    },
  };
}
