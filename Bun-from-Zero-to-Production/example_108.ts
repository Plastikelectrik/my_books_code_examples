import { Database } from "bun:sqlite";
import { Sessions, createSessionTable } from "./sessions";

const db = new Database(":memory:", { strict: true });
db.run(`CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
) STRICT`);
createSessionTable(db);
const sessions = new Sessions(db);

type User = {
  id: number;
  email: string;
  password: string;
};
const COOKIE = "session";

// Used when the user does not exist: see the explanation
const DUMMY = await Bun.password.hash(
  crypto.randomUUID(),
);

async function readCredentials(req: Request) {
  const body: any = await req.json().catch(() => null);
  const email = String(body?.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(body?.password ?? "");
  const valid =
    email.includes("@") &&
    password.length >= 15 &&
    password.length <= 200;
  return valid ? { email, password } : null;
}

const fail = (status: number, error: string) =>
  Response.json({ error }, { status });

const server = Bun.serve({
  port: 0,
  routes: {
    "/register": {
      POST: async (req) => {
        const input = await readCredentials(req);
        if (!input)
          return fail(422, "Invalid email or password");
        const hash = await Bun.password.hash(
          input.password,
        );
        db.query(
          `INSERT INTO users (email, password) VALUES (?, ?)
           ON CONFLICT DO NOTHING`,
        ).run(input.email, hash);
        return new Response(null, { status: 202 });
      },
    },
    "/login": {
      POST: async (req) => {
        const input = await readCredentials(req);
        const user = db
          .query<User, [string]>(
            "SELECT * FROM users WHERE email = ?",
          )
          .get(input?.email ?? "");
        const ok = await Bun.password.verify(
          input?.password || "-",
          user?.password ?? DUMMY,
        );
        if (!user || !ok)
          return fail(401, "Wrong credentials");

        req.cookies.set(
          COOKIE,
          sessions.create(user.id),
          {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            maxAge: 14 * 24 * 60 * 60,
          },
        );
        return new Response(null, { status: 204 });
      },
    },
    "/me": (req) => {
      const token = req.cookies.get(COOKIE);
      const userId = token
        ? sessions.findUser(token)
        : null;
      if (!userId) return fail(401, "Please log in");
      return Response.json({ userId });
    },
    "/logout": {
      POST: (req) => {
        const token = req.cookies.get(COOKIE);
        if (token) sessions.destroy(token);
        req.cookies.delete(COOKIE);
        return new Response(null, { status: 204 });
      },
    },
  },
});

const post = (path: string, body: object, cookie = "") =>
  fetch(new URL(path, server.url), {
    method: "POST",
    body: JSON.stringify(body),
    headers: { Cookie: cookie },
  });
const me = (cookie: string) =>
  fetch(new URL("/me", server.url), {
    headers: { Cookie: cookie },
  });

const ana = {
  email: "Ana@Example.com",
  password: "seven blue umbrellas",
};
console.log(
  "register",
  (await post("/register", ana)).status,
);
const bad = { ...ana, password: "seven red umbrellas" };
console.log(
  "wrong   ",
  (await post("/login", bad)).status,
);

const res = await post("/login", ana);
const cookie = res.headers
  .get("set-cookie")!
  .split(";")[0]!;
console.log("login   ", res.status);
console.log("me      ", await (await me(cookie)).json());
await post("/logout", {}, cookie);
console.log("after   ", (await me(cookie)).status);
await server.stop();
