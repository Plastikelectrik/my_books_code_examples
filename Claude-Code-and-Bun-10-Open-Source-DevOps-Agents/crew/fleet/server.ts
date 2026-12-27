import { timingSafeEqual } from "node:crypto";
import type { Gate } from "../kit/gate";
import type { Queue } from "./queue";
import {
  type Fields,
  type Table,
  workFor,
} from "./table";

export interface ServerOptions {
  table: Table;
  queue: Queue;
  gate: Gate;
  /** Shared with whoever sends the events */
  secret: string;
  /** name -> hash of the password, from Bun.password.hash */
  users: Record<string, string>;
  /** Called when there may be something to do */
  wake(): void;
  /** Called with each approval: what "then" says */
  approved(kind: string, id: string): void;
  port?: number;
}

const sign = (secret: string, body: string) =>
  new Bun.CryptoHasher("sha256", secret)
    .update(body)
    .digest("hex");
const same = (a: string, b: string) =>
  a.length === b.length &&
  timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function startServer(options: ServerOptions) {
  const { table, queue, gate, secret, users } = options;

  async function who(
    request: Request,
  ): Promise<string | null> {
    const header =
      request.headers.get("authorization") ?? "";
    const [, code = ""] =
      header.match(/^Basic ([\w+/=]+)$/) ?? [];
    const [name = "", ...rest] = atob(code).split(":");
    const hash = users[name];
    if (!hash) return null;
    const isRight = await Bun.password.verify(
      rest.join(":"),
      hash,
    );
    return isRight ? name : null;
  }
  const ask = () =>
    new Response("Who are you?", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="crew"',
      },
    });

  return Bun.serve({
    hostname: "127.0.0.1",
    port: options.port ?? 4000,
    routes: {
      "/events": {
        async POST(request) {
          const body = await request.text();
          const given =
            request.headers.get("x-signature") ?? "";
          if (!same(given, sign(secret, body))) {
            return new Response("Bad signature", {
              status: 401,
            });
          }
          const { type, fields } = JSON.parse(body) as {
            type: string;
            fields: Fields;
          };
          let work;
          try {
            work = workFor(table, type, fields);
          } catch (error) {
            const text = (error as Error).message;
            return new Response(text, { status: 400 });
          }
          const answers = work.map((w) => ({
            agent: w.agent,
            ignored: queue.add(w),
          }));
          options.wake();
          return Response.json(answers, { status: 202 });
        },
      },
      "/": async (request) => {
        if (!(await who(request))) return ask();
        const forms = gate.waiting().map((p) => {
          const text = Bun.escapeHTML(p.summary);
          const action = `/proposals/${p.id}`;
          return `<form method="post" action="${action}">
<h2>${Bun.escapeHTML(p.kind)}</h2><pre>${text}</pre>
<button name="say" value="yes">Yes, do it</button>
<button name="say" value="no">No</button></form>`;
        });
        const rows = queue
          .last()
          .map((j) => `<li>${j.agent}: ${j.state}</li>`);
        const html = `<!doctype html><title>Crew</title>
<style>body{font:16px system-ui;max-width:50em;margin:2em auto}
pre{white-space:pre-wrap;background:#eee;padding:1em}</style>
<h1>${forms.length} waiting for you</h1>${forms.join("")}
<h2>Lately</h2><ul>${rows.join("")}</ul>`;
        const headers = {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy":
            "default-src 'none'; style-src 'unsafe-inline'; " +
            "form-action 'self'; frame-ancestors 'none'",
        };
        return new Response(html, { headers });
      },
      "/proposals/:id": {
        async POST(request) {
          const name = await who(request);
          if (!name) return ask();
          // Only from our own page, and not from another
          if (
            request.headers.get("sec-fetch-site") !==
            "same-origin"
          ) {
            return new Response("No", { status: 403 });
          }
          const { id } = request.params;
          const kind = gate
            .waiting()
            .find((p) => p.id === id)?.kind;
          const say = (await request.formData()).get(
            "say",
          );
          const isYes = say === "yes";
          const isMoved = isYes
            ? gate.approve(id, name)
            : gate.refuse(id, name);
          if (!isMoved || !kind) {
            return new Response(
              "Somebody answered before you",
              {
                status: 409,
              },
            );
          }
          if (isYes) options.approved(kind, id);
          return Response.redirect("/", 303);
        },
      },
    },
  });
}
