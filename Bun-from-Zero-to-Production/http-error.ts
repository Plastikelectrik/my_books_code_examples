export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly details?: Record<string, string>,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export function errorResponse(error: unknown): Response {
  if (error instanceof HttpError) {
    const { status, message, details } = error;
    return Response.json(
      { error: message, details },
      { status },
    );
  }
  // Unknown error: details go only to our log
  console.error(error);
  return Response.json(
    { error: "Internal server error" },
    { status: 500 },
  );
}
