type Handler = (req: Request) => Promise<Response>;

function withTimeLimit(
  ms: number,
  handler: Handler,
): Handler {
  return (req) =>
    Promise.race([
      handler(req),
      Bun.sleep(ms).then(
        () => new Response("Too slow", { status: 503 }),
      ),
    ]);
}

const slow: Handler = async () => {
  await Bun.sleep(100);
  return new Response("ok");
};

const req = new Request("http://localhost/");
console.log((await withTimeLimit(20, slow)(req)).status);
console.log((await withTimeLimit(500, slow)(req)).status);
