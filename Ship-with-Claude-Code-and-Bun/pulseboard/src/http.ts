import { timingSafeEqual } from "node:crypto";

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
    const headers: Record<string, string> =
      error.status === 401
        ? { "WWW-Authenticate": "Bearer" }
        : {};
    return Response.json(
      { error: error.message },
      { status: error.status, headers },
    );
  }
  console.error(error);
  return Response.json(
    { error: "Internal error" },
    { status: 500 },
  );
}

const digest = (text: string) =>
  new Bun.CryptoHasher("sha256").update(text).digest();

/** Returns a function that throws if a request has no token */
export function createGuard(token: string) {
  const expected = digest(token);
  return (req: Request) => {
    const header = req.headers.get("authorization") ?? "";
    const received = header.replace(/^Bearer /, "");
    if (!timingSafeEqual(digest(received), expected)) {
      throw new HttpError(
        401,
        "A valid token is required",
      );
    }
  };
}
