const port = Number(Bun.env.PORT ?? 3000);
const mode = Bun.env.APP_MODE ?? "local";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error("PORT must be a number from 1 to 65535");
  process.exit(1);
}

console.log({ port, mode });
