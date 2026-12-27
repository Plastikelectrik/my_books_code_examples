import { Database } from "bun:sqlite";

function env(name: string): string {
  const value = Bun.env[name];
  if (!value)
    throw new Error(`Missing variable: ${name}`);
  return value;
}

const db = new Database(env("DATABASE_PATH"), {
  strict: true,
});
let shuttingDown = false;

const server = Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  routes: {
    // The process is alive
    "/healthz": new Response("ok"),
    // It can attend to users
    "/readyz": () => {
      if (shuttingDown)
        return new Response("no", { status: 503 });
      db.query("SELECT 1").get();
      return new Response("ok");
    },
  },
  error(error) {
    console.error(error);
    return new Response("Internal error", {
      status: 500,
    });
  },
});
console.log("started on", server.hostname);

async function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  setTimeout(() => process.exit(1), 10_000).unref();
  await server.stop();
  db.close();
  console.log("closed cleanly");
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
