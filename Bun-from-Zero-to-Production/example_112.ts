function required(name: string, minLength = 1): string {
  const value = Bun.env[name];
  if (!value || value.length < minLength) {
    throw new Error(`Missing or too short: ${name}`);
  }
  return value;
}

export const config = {
  port: Number(Bun.env.PORT ?? 3000),
  sessionSecret: required("SESSION_SECRET", 32),
};

console.log("ready on port", config.port);
