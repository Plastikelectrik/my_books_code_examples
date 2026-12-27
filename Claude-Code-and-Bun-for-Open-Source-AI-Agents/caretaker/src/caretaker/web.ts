import { timingSafeEqual } from "node:crypto";
import type { Queue } from "../runs/queue";
import type { Approvals } from "../safety/approvals";
import { describe } from "../safety/describe";

export interface WebOptions {
  queue: Queue;
  approvals: Approvals;
  /** Agreed with the forge, to sign the notices */
  webhookSecret: string;
  /** Password for the page */
  password: string;
  port?: number;
}

const same = (a: string, b: string) => {
  const hash = (t: string) =>
    new Bun.SHA256().update(t).digest();
  return timingSafeEqual(hash(a), hash(b));
};

export function createWeb(options: WebOptions) {
  const { queue, approvals, webhookSecret, password } =
    options;

  /** Returns who it is, or null */
  function user(request: Request): string | null {
    const header =
      request.headers.get("authorization") ?? "";
    const [name = "", ...rest] = atob(
      header.match(/^Basic ([A-Za-z0-9+/=]+)$/)?.[1] ??
        "",
    ).split(":");
    return name && same(rest.join(":"), password)
      ? name
      : null;
  }
  const enter = () =>
    new Response("Who are you?", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Caretaker"',
      },
    });

  return Bun.serve({
    port: options.port ?? 3000,
    hostname: "127.0.0.1",
    routes: {
      "/webhook": {
        async POST(request) {
          const body = await request.text();
          const signature = new Bun.CryptoHasher(
            "sha256",
            webhookSecret,
          )
            .update(body)
            .digest("hex");
          const given = request.headers.get(
            "x-hub-signature-256",
          );
          if (!same(given ?? "", `sha256=${signature}`)) {
            return new Response("Bad signature", {
              status: 401,
            });
          }
          const { action, issue } = JSON.parse(body);
          if (
            action === "opened" &&
            Number.isInteger(issue?.number)
          ) {
            const { number } = issue;
            // The forge may repeat a notice: the key avoids it
            queue.add("issue", `issue-${number}`, {
              issue: number,
            });
          }
          return new Response(null, { status: 202 });
        },
      },
      // Only numbers: it can be seen without a password
      "/health": () => Response.json(queue.count()),
      "/": (request) => {
        if (!user(request)) return enter();
        const items = approvals.pending().map((a) => {
          const text = Bun.escapeHTML(describe(a));
          const action = `/approvals/${a.id}`;
          return `<form method="post" action="${action}">
<pre>${text}</pre>
<input name="note" placeholder="Why not, or what to change">
<button name="state" value="rejected">Reject</button>
<button name="state" value="approved">Approve</button>
</form>`;
        });
        const html = `<!doctype html><title>Caretaker</title>
<style>body{font:16px sans-serif;max-width:60em;margin:auto}
pre{white-space:pre-wrap;border:1px solid;padding:1em}</style>
<h1>${items.length} waiting</h1>${items.join("")}`;
        return new Response(html, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            // Even if something escaped, it would not execute
            "Content-Security-Policy":
              "default-src 'none'; form-action 'self'; " +
              "frame-ancestors 'none'; " +
              "style-src 'unsafe-inline'",
          },
        });
      },
      "/approvals/:id": {
        async POST(request) {
          const who = user(request);
          if (!who) return enter();
          // Another website cannot press the button for you
          const site = request.headers.get(
            "sec-fetch-site",
          );
          if (site !== "same-origin") {
            return new Response("No", { status: 403 });
          }
          const form = await request.formData();
          const state = form.get("state");
          if (
            state !== "approved" &&
            state !== "rejected"
          ) {
            return new Response("What?", { status: 400 });
          }
          const id = Number(request.params.id);
          const note = String(
            form.get("note") ?? "",
          ).trim();
          const row = approvals
            .pending()
            .find((a) => a.id === id);
          if (
            !row ||
            !approvals.decide(
              id,
              state,
              who,
              note || null,
            )
          ) {
            return new Response("Already decided", {
              status: 409,
            });
          }
          queue.wake(Number(row.run));
          return Response.redirect("/", 303);
        },
      },
    },
  });
}
