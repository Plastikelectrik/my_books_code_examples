const secret = "read this from the environment";

const token = Bun.CSRF.generate(secret, {
  sessionId: "session-of-ana",
  expiresIn: 60 * 60 * 1000,
});

const check = (sessionId: string, value: string) =>
  Bun.CSRF.verify(value, { secret, sessionId });

console.log(
  "same session: ",
  check("session-of-ana", token),
);
console.log(
  "other session:",
  check("session-of-eve", token),
);
console.log(
  "modified:     ",
  check("session-of-ana", token + "x"),
);
