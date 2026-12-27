export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export function toResponse(error: unknown): Response {
  if (error instanceof HttpError) {
    return Response.json(
      { error: error.message },
      { status: error.status },
    );
  }
  console.error(error);
  return Response.json(
    { error: "Internal server error" },
    { status: 500 },
  );
}

export async function readBody(
  req: Request,
): Promise<Record<string, unknown>> {
  const body: unknown = await req
    .json()
    .catch(() => null);
  if (typeof body !== "object" || body === null) {
    throw new HttpError(400, "Expected a JSON object");
  }
  return body as Record<string, unknown>;
}

/** Rejects requests started by a page from another site */
export function checkOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return; // not a browser, or same-origin GET
  const host = req.headers.get("host");
  if (
    !URL.canParse(origin) ||
    new URL(origin).host !== host
  ) {
    throw new HttpError(403, "Origin not allowed");
  }
}

export class RateLimiter {
  #counts = new Map<string, number>();
  #period = 0;

  constructor(
    private limit: number,
    private periodMs: number,
  ) {}

  check(key: string) {
    const period = Math.floor(Date.now() / this.periodMs);
    if (period !== this.#period) {
      this.#period = period;
      this.#counts.clear(); // also keeps the memory limited
    }
    const count = (this.#counts.get(key) ?? 0) + 1;
    this.#counts.set(key, count);
    if (count > this.limit) {
      throw new HttpError(
        429,
        "Too many attempts, try later",
      );
    }
  }
}
