import type { Store } from "./db/store";
import {
  HttpError,
  createGuard,
  toResponse,
} from "./http";
import { type Board, createBoard } from "./page/board";
import { validateMonitor } from "./validate";

const DAY = 24 * 60 * 60 * 1000;
const MAX_MONITORS = 200;

export interface AppOptions {
  store: Store;
  adminToken: string;
  port: number;
  board?: Board;
  /** Rejects addresses that must not be visited */
  checkUrl?: (url: string) => Promise<void>;
}

const readJson = (req: Request): Promise<unknown> =>
  req.json().catch(() => {
    throw new HttpError(
      400,
      "The body is not valid JSON",
    );
  });

export function createApp(options: AppOptions) {
  const { store, port, checkUrl } = options;
  const board = options.board ?? createBoard(store);
  const requireAdmin = createGuard(options.adminToken);

  async function createMonitor(req: Request) {
    requireAdmin(req);
    const body = await readJson(req);
    const result = validateMonitor(body);
    if (!result.ok)
      throw new HttpError(422, result.error);
    await checkUrl?.(result.value.url);

    if (store.countMonitors() >= MAX_MONITORS) {
      throw new HttpError(
        409,
        "The limit is 200 monitors",
      );
    }
    const monitor = store.addMonitor(result.value);
    if (!monitor) {
      throw new HttpError(
        409,
        "This URL is already monitored",
      );
    }
    board.refresh();
    return Response.json(monitor, { status: 201 });
  }

  return Bun.serve({
    port,
    maxRequestBodySize: 16 * 1024,
    routes: {
      "/": () => board.page(),
      "/style.css": board.style,
      "/live.js": board.script,
      "/live": (req, server) => {
        server.timeout(req, 0); // the stream never ends
        return board.live();
      },
      "/healthz": new Response("ok"),
      "/api/status": () =>
        Response.json({
          monitors: store.statuses(Date.now() - DAY),
          incidents: store.recentIncidents(10),
        }),
      "/api/monitors": {
        GET: (req) => {
          requireAdmin(req);
          return Response.json(store.listMonitors());
        },
        POST: createMonitor,
      },
      "/api/monitors/:id": {
        PATCH: async (req) => {
          requireAdmin(req);
          const body = await readJson(req);
          const paused =
            body instanceof Object && "paused" in body
              ? body.paused
              : null;
          if (typeof paused !== "boolean") {
            throw new HttpError(
              422,
              "paused: must be true or false",
            );
          }
          const monitor = store.setPaused(
            Number(req.params.id),
            paused,
            Date.now(),
          );
          if (!monitor) {
            throw new HttpError(404, "Monitor not found");
          }
          board.refresh();
          return Response.json({ ...monitor, paused });
        },
        DELETE: (req) => {
          requireAdmin(req);
          if (
            !store.deleteMonitor(Number(req.params.id))
          ) {
            throw new HttpError(404, "Monitor not found");
          }
          board.refresh();
          return new Response(null, { status: 204 });
        },
      },
    },
    fetch: () =>
      toResponse(new HttpError(404, "Not found")),
    error: toResponse,
  });
}
