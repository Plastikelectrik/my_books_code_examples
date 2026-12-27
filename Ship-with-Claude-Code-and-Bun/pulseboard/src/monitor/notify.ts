export interface Alert {
  type: "incident.opened" | "incident.closed";
  monitor: string;
  reason: string;
  startedAt: number;
  endedAt: number | null;
}

export type Notify = (alert: Alert) => Promise<boolean>;

export interface NotifierOptions {
  url: string;
  secret: string;
  /** Pause before each attempt, in milliseconds */
  delays?: number[];
}

export function sign(
  secret: string,
  text: string,
): string {
  return new Bun.CryptoHasher("sha256", secret)
    .update(text)
    .digest("hex");
}

export function createNotifier(
  options: NotifierOptions,
): Notify {
  const {
    url,
    secret,
    delays = [0, 1000, 5000],
  } = options;

  return async (alert) => {
    const body = JSON.stringify(alert);
    for (const delay of delays) {
      await Bun.sleep(delay);
      const time = Math.floor(
        Date.now() / 1000,
      ).toString();
      try {
        const res = await fetch(url, {
          method: "POST",
          body,
          signal: AbortSignal.timeout(5000),
          headers: {
            "Content-Type": "application/json",
            "X-Pulseboard-Time": time,
            "X-Pulseboard-Signature": sign(
              secret,
              `${time}.${body}`,
            ),
          },
        });
        if (res.ok) return true;
        console.warn(`Webhook answered ${res.status}`);
      } catch {
        console.warn("Webhook could not be reached");
      }
    }
    console.error(`Alert not delivered: ${body}`);
    return false;
  };
}
