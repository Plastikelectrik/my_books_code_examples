import {
  appendFileSync,
  existsSync,
  readFileSync,
} from "node:fs";
import { redact } from "../../kit/redact";
import {
  type Sources,
  clock,
  openFolder,
} from "./sources";

export interface Piece {
  id: string;
  source: string;
  text: string;
}
const MOST_LINES = 40;
const MOST_CALLS = 25;

const time = {
  type: "string",
  description: 'time of the day, like "14:05"',
};
const TOOLS = [
  {
    name: "search_logs",
    description:
      "Lines of the logs between two times. Filter by " +
      "service and by a text. Returns 40 at most, and how " +
      "many there are.",
    inputSchema: {
      type: "object",
      properties: {
        from: time,
        to: time,
        service: { type: "string" },
        text: { type: "string" },
      },
      required: ["from", "to"],
    },
  },
  {
    name: "read_metric",
    description:
      "The values of a metric, one for each minute.",
    inputSchema: {
      type: "object",
      properties: {
        from: time,
        to: time,
        service: { type: "string" },
        metric: { type: "string" },
      },
      required: ["from", "to", "service", "metric"],
    },
  },
  {
    name: "list_changes",
    description:
      "Deployments and changes of configuration.",
    inputSchema: {
      type: "object",
      properties: { from: time, to: time },
      required: ["from", "to"],
    },
  },
];

export function createWindow(options: {
  sources: Sources;
  /** "2027-01-12": the model only speaks of times */
  day: string;
  /** Where the evidence is written down */
  file: string;
}) {
  const { sources, day, file } = options;
  const count = () =>
    existsSync(file)
      ? readFileSync(file, "utf8").trim().split("\n")
          .length
      : 0;

  async function answer(
    name: string,
    args: Record<string, string>,
  ) {
    const moment = (text = "") => {
      const at = Date.parse(
        `${day}T${text.padEnd(8, ":00")}Z`,
      );
      if (Number.isNaN(at))
        throw new Error(`Bad time: ${text}`);
      return at;
    };
    const window = {
      from: moment(args.from),
      to: moment(args.to),
    };
    const { service, text, metric } = args;
    switch (name) {
      case "search_logs": {
        const all = await sources.logs({
          ...window,
          service,
          text,
        });
        const lines = all
          .slice(0, MOST_LINES)
          .map((l) =>
            [
              clock(l.at),
              l.service,
              l.level,
              l.text,
            ].join(" "),
          );
        const rest = all.length - lines.length;
        if (rest > 0)
          lines.push(`(and ${rest} more: narrow it)`);
        return lines.join("\n") || "No lines";
      }
      case "read_metric": {
        const all = await sources.series(window);
        const one = all.find(
          (s) =>
            s.service === service && s.metric === metric,
        );
        if (!one) {
          const names = all.map(
            (s) => `${s.service}/${s.metric}`,
          );
          throw new Error(
            `It does not exist. Use: ${names.join(", ")}`,
          );
        }
        return one.points
          .map((p) => `${clock(p.at)} ${p.value}`)
          .join("\n");
      }
      case "list_changes": {
        const all = await sources.changes(window);
        return (
          all
            .map(
              (c) =>
                `${clock(c.at)} ${c.service}: ${c.what}`,
            )
            .join("\n") || "No changes"
        );
      }
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  }

  return {
    async call(
      name: string,
      args: Record<string, string>,
    ) {
      const n = count();
      if (n >= MOST_CALLS) {
        const text =
          "No more questions. Conclude with what you have.";
        return {
          content: [{ type: "text", text }],
          isError: true,
        };
      }
      try {
        const { text } = redact(await answer(name, args));
        const piece: Piece = {
          id: `Q${n + 1}`,
          source: `${name} ${JSON.stringify(args)}`,
          text,
        };
        appendFileSync(
          file,
          `${JSON.stringify(piece)}\n`,
        );
        const shown = `[${piece.id}]\n${text}`;
        return {
          content: [{ type: "text", text: shown }],
        };
      } catch (error) {
        const { message: text } = error as Error;
        return {
          content: [{ type: "text", text }],
          isError: true,
        };
      }
    },
  };
}

type Message = {
  id?: number | string;
  method?: string;
  params?: Record<string, unknown>;
};

/** The protocol, for clients of the two generations */
export function protocol(
  window: ReturnType<typeof createWindow>,
) {
  const NEW = "2026-07-28";
  return async ({ id, method, params = {} }: Message) => {
    if (id === undefined) return null; // a notice: no answer
    const meta = params._meta as
      Record<string, unknown> | undefined;
    const version =
      meta?.["io.modelcontextprotocol/protocolVersion"];
    const extra = version
      ? { resultType: "complete" }
      : {};
    const ok = (result: object) => ({
      jsonrpc: "2.0",
      id,
      result: { ...extra, ...result },
    });
    const info = { name: "incident", version: "1.0.0" };
    const capabilities = { tools: {} };
    if (version && version !== NEW) {
      const data = {
        supported: [NEW],
        requested: version,
      };
      const message = "Unsupported protocol version";
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32022, message, data },
      };
    }
    switch (method) {
      case "server/discover":
        if (version)
          return ok({
            supportedVersions: [NEW],
            capabilities,
          });
        break;
      case "initialize":
        return ok({
          protocolVersion: "2025-11-25",
          capabilities,
          serverInfo: info,
        });
      case "tools/list":
        return ok({ tools: TOOLS });
      case "tools/call": {
        const { name, arguments: args = {} } = params as {
          name: string;
          arguments?: Record<string, string>;
        };
        return ok(await window.call(name, args));
      }
    }
    const message = `Unknown method: ${method}`;
    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message },
    };
  };
}

if (import.meta.main) {
  const [folder = "", day = "", file = ""] =
    process.argv.slice(2);
  const sources = await openFolder(folder);
  const respond = protocol(
    createWindow({ sources, day, file }),
  );
  for await (const line of console) {
    if (!line.trim()) continue;
    const answer = await respond(JSON.parse(line));
    if (answer)
      process.stdout.write(`${JSON.stringify(answer)}\n`);
  }
}
