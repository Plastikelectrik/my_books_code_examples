import { mkdir } from "node:fs/promises";

await mkdir("uploads", { recursive: true });
const MAX_BYTES = 2 * 1024 * 1024;

const server = Bun.serve({
  port: 0,
  routes: {
    "/upload": {
      POST: async (req) => {
        const form = await req.formData();
        const file = form.get("file");
        if (!(file instanceof File)) {
          return new Response("Missing file", {
            status: 422,
          });
        }
        if (file.size > MAX_BYTES) {
          return new Response("Too large", {
            status: 413,
          });
        }
        // Never use the client's file name as a path
        const id = crypto.randomUUID();
        await Bun.write(`uploads/${id}`, file);
        return Response.json({
          original: file.name,
          size: file.size,
          renamed: id !== file.name,
        });
      },
    },
  },
});

const form = new FormData();
form.set("file", new File(["hello"], "../../evil.txt"));
const res = await fetch(new URL("/upload", server.url), {
  method: "POST",
  body: form,
});
console.log(res.status, await res.json());
await server.stop();
