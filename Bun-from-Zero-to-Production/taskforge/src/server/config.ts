export interface Config {
  port: number;
  databasePath: string;
  secureCookies: boolean;
}

export function loadConfig(
  env: Record<string, string | undefined>,
): Config {
  const port = Number(env.PORT ?? 3000);
  if (
    !Number.isInteger(port) ||
    port < 0 ||
    port > 65535
  ) {
    throw new Error("PORT is not a valid port number");
  }
  return {
    port,
    databasePath: env.DATABASE_PATH ?? "taskforge.sqlite",
    secureCookies: env.NODE_ENV === "production",
  };
}
