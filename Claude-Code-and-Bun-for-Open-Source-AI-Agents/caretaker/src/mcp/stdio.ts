import type {
  createMcpServer,
  RpcMessage,
} from "./server";

/** Separates a stream into lines */
export async function* lines(
  stream: ReadableStream<Uint8Array>,
): AsyncGenerator<string> {
  const decoder = new TextDecoder();
  let rest = "";
  for await (const chunk of stream) {
    rest += decoder.decode(chunk, { stream: true });
    const parts = rest.split("\n");
    rest = parts.pop()!;
    yield* parts.filter((line) => line.trim() !== "");
  }
}

export async function serveStdio(
  server: ReturnType<typeof createMcpServer>,
): Promise<void> {
  const working = new Set<Promise<void>>();
  const send = (message: RpcMessage) =>
    process.stdout.write(`${JSON.stringify(message)}\n`);

  for await (const line of lines(Bun.stdin.stream())) {
    let message: RpcMessage;
    try {
      message = JSON.parse(line);
    } catch {
      send({
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32700,
          message: "It is not JSON",
        },
      });
      continue;
    }
    // We do not wait: a slow one must not block the others
    const work = server.handle(message).then((answer) => {
      if (answer) send(answer);
    });
    working.add(work);
    work.finally(() => working.delete(work));
  }
  // The client has closed. We finish what was in progress
  await Promise.all(working);
}
