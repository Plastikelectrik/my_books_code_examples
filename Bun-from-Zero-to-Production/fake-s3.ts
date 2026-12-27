export function startFakeS3() {
  const objects = new Map<string, Blob>();
  return Bun.serve({
    port: 0,
    async fetch(req) {
      const key = new URL(req.url).pathname;
      if (req.method === "PUT") {
        const type =
          req.headers.get("content-type") ?? "";
        const body = await req.arrayBuffer();
        objects.set(key, new Blob([body], { type }));
        return new Response(null, {
          headers: { ETag: '"1"' },
        });
      }
      const object = objects.get(key);
      if (!object)
        return new Response(null, { status: 404 });
      if (req.method === "DELETE") {
        objects.delete(key);
        return new Response(null, { status: 204 });
      }
      return new Response(object);
    },
  });
}
