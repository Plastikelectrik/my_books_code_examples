import type { Store } from "../db/store";
import live from "./live.js" with { type: "text" };
import { renderBoard, renderPage } from "./render";
import style from "./style.css" with { type: "text" };

const DAY = 24 * 60 * 60 * 1000;
const MAX_VIEWERS = 1000;

const SECURITY = {
  "Content-Security-Policy": [
    "default-src 'none'",
    "style-src 'self'",
    "script-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
  ].join("; "),
  "X-Content-Type-Options": "nosniff",
};

const asset = (body: string, type: string) =>
  new Response(body, {
    headers: { ...SECURITY, "Content-Type": type },
  });

export type Board = ReturnType<typeof createBoard>;

export function createBoard(store: Store) {
  type Viewer = ReadableStreamDefaultController<string>;
  const viewers = new Set<Viewer>();

  const draw = () =>
    renderBoard({
      monitors: store.statuses(Date.now() - DAY),
      incidents: store.recentIncidents(10),
    });
  const message = (board: string) =>
    `event: board\ndata: ${JSON.stringify(board)}\n\n`;

  let last = "";
  function send(text: string) {
    for (const viewer of viewers) viewer.enqueue(text);
  }
  // Keeps the connections open through proxies
  const heartbeat = setInterval(
    () => send(": hi\n\n"),
    25_000,
  );
  heartbeat.unref(); // it does not keep the process alive

  return {
    style: asset(style, "text/css; charset=utf-8"),
    script: asset(live, "text/javascript; charset=utf-8"),

    page: () =>
      asset(
        renderPage(draw()),
        "text/html; charset=utf-8",
      ),

    live(): Response {
      if (viewers.size >= MAX_VIEWERS) {
        return new Response("Too many viewers", {
          status: 503,
        });
      }
      let me: Viewer;
      const stream = new ReadableStream<string>({
        start(controller) {
          me = controller;
          viewers.add(me);
          me.enqueue(message(draw()));
        },
        cancel: () => void viewers.delete(me),
      });
      return new Response(stream, {
        headers: {
          ...SECURITY,
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-store",
          "X-Accel-Buffering": "no",
        },
      });
    },

    /** Sends the board to everybody, if it has changed */
    refresh() {
      if (viewers.size === 0) return;
      const board = draw();
      if (board === last) return;
      last = board;
      send(message(board));
    },

    close() {
      clearInterval(heartbeat);
      for (const viewer of viewers) viewer.close();
      viewers.clear();
    },
  };
}
