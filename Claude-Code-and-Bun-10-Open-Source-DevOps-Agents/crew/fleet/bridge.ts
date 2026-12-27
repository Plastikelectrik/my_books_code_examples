import type { Fields } from "./table";

interface Alert {
  status: "firing" | "resolved";
  labels: Record<string, string>;
  annotations: Record<string, string>;
}
export interface Event {
  type: string;
  fields: Fields;
}

/** The name of an alert, and the event that it produces */
const KNOWN = new Map<string, (a: Alert) => Event>([
  ["KubePodCrashLooping", podsOf],
  ["KubePodNotReady", podsOf],
  ["NodeFilesystemSpaceFillingUp", diskOf],
]);
function diskOf({ labels, annotations }: Alert): Event {
  const host = labels.instance ?? "unknown";
  const text =
    annotations.summary ?? "A disk is filling up";
  return { type: "alert.disk", fields: { host, text } };
}
function podsOf({ labels }: Alert): Event {
  const { cluster = "default", namespace = "default" } =
    labels;
  return {
    type: "alert.pods",
    fields: { cluster, namespace },
  };
}

export function translate(body: unknown): Event[] {
  const { alerts = [] } = body as { alerts?: Alert[] };
  const events = alerts
    // What has been solved does not need a doctor
    .filter((a) => a.status === "firing")
    .flatMap(
      (a) =>
        KNOWN.get(a.labels.alertname ?? "")?.(a) ?? [],
    );
  // Thirty pods of the same service arrive as thirty alerts
  return [
    ...new Map(
      events.map((e) => [JSON.stringify(e), e]),
    ).values(),
  ];
}

export function startBridge(options: {
  token: string;
  crew: string;
  secret: string;
  port?: number;
}) {
  const { token, crew, secret } = options;
  return Bun.serve({
    hostname: "127.0.0.1",
    port: options.port ?? 4001,
    async fetch(request) {
      const given = request.headers.get("authorization");
      if (given !== `Bearer ${token}`) {
        return new Response("Who are you?", {
          status: 401,
        });
      }
      let wrong = 0;
      for (const event of translate(
        await request.json(),
      )) {
        const body = JSON.stringify(event);
        const signature = new Bun.CryptoHasher(
          "sha256",
          secret,
        )
          .update(body)
          .digest("hex");
        const answer = await fetch(
          new URL("/events", crew),
          {
            method: "POST",
            headers: { "x-signature": signature },
            body,
          },
        ).catch(() => null);
        if (!answer?.ok) wrong++;
      }
      // With an error, Alertmanager will try again by itself
      return new Response(null, {
        status: wrong ? 502 : 204,
      });
    },
  });
}
