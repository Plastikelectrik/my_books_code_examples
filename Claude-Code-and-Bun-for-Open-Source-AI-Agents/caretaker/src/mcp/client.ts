import { type Tool, ToolError } from "../agent/tool";
import { MODERN, type RpcMessage } from "./server";
import { lines } from "./stdio";

const META = "io.modelcontextprotocol";
const NAME = /^[A-Za-z0-9_.-]{1,64}$/;

interface Described {
  name: string;
  description?: string;
  inputSchema: object;
}

export interface McpClientOptions {
  /** Goes before the name of each tool: "docs__search" */
  prefix: string;
  command: string[];
  /** Only these. The others are ignored */
  allowed: string[];
  /** The fingerprint of the tools that somebody reviewed */
  expected?: string;
  /** Variables for the server. Ours are not inherited */
  env?: Record<string, string>;
  timeoutMs?: number;
}

export async function connectMcp(
  options: McpClientOptions,
) {
  const {
    prefix,
    command,
    allowed,
    timeoutMs = 30_000,
  } = options;
  const child = Bun.spawn(command, {
    stdin: "pipe",
    stdout: "pipe",
    stderr: "ignore",
    env: { PATH: process.env.PATH ?? "", ...options.env },
  });
  const waiting = new Map<
    number,
    (m: RpcMessage) => void
  >();
  let nextId = 1;

  (async () => {
    for await (const line of lines(child.stdout)) {
      try {
        const message = JSON.parse(line) as RpcMessage;
        waiting.get(Number(message.id))?.(message);
      } catch {
        // Noise from a server that writes where it should not
      }
    }
  })();

  async function request<T>(
    method: string,
    params: object = {},
  ): Promise<T> {
    const id = nextId++;
    const { promise, resolve, reject } =
      Promise.withResolvers<RpcMessage>();
    waiting.set(id, resolve);
    const timer = setTimeout(
      () =>
        reject(
          new Error(`${prefix}: no answer to ${method}`),
        ),
      timeoutMs,
    );
    child.exited.then(() =>
      reject(
        new Error(`${prefix}: the server has closed`),
      ),
    );
    const _meta = {
      [`${META}/protocolVersion`]: MODERN,
      [`${META}/clientInfo`]: {
        name: "caretaker",
        version: "0.1.0",
      },
      [`${META}/clientCapabilities`]: {},
    };
    const message = {
      jsonrpc: "2.0",
      id,
      method,
      params: { ...params, _meta },
    };
    try {
      child.stdin.write(`${JSON.stringify(message)}\n`);
      await child.stdin.flush();
      const answer = await promise;
      if (answer.error) {
        const { code, message: text } = answer.error;
        throw new Error(`${prefix}: ${text} (${code})`);
      }
      return answer.result as T;
    } finally {
      clearTimeout(timer);
      waiting.delete(id);
    }
  }

  const close = () => child.kill();
  try {
    const { tools } = await request<{
      tools: Described[];
    }>("tools/list");
    const chosen = tools
      .filter(
        (t) =>
          allowed.includes(t.name) && NAME.test(t.name),
      )
      .sort((a, b) => a.name.localeCompare(b.name));
    const fingerprint = new Bun.CryptoHasher("sha256")
      .update(JSON.stringify(chosen))
      .digest("hex")
      .slice(0, 16);
    if (
      options.expected &&
      options.expected !== fingerprint
    ) {
      throw new Error(
        `${prefix}: the tools have changed (${fingerprint})`,
      );
    }

    return {
      fingerprint,
      close,
      tools: chosen.map((tool): Tool => ({
        spec: {
          name: `${prefix}__${tool.name}`,
          description: (tool.description ?? "").slice(
            0,
            1000,
          ),
          input_schema: tool.inputSchema,
        },
        // What it says about itself is not a guarantee
        readOnly: false,
        async run(input) {
          const result = await request<{
            content: { type: string; text?: string }[];
            isError?: boolean;
          }>("tools/call", {
            name: tool.name,
            arguments: input,
          });
          const text = result.content
            .map((c) => c.text ?? `[${c.type}]`)
            .join("\n")
            .slice(0, 20_000);
          if (result.isError) throw new ToolError(text);
          return text;
        },
      })),
    };
  } catch (error) {
    close();
    throw error;
  }
}
