import type { Database } from "bun:sqlite";
import type { BunRequest } from "bun";
import page from "../client/index.html";
import { LIMITS, cleanText } from "../shared/types";
import { Auth, type User } from "./auth";
import {
  HttpError,
  RateLimiter,
  checkOrigin,
  readBody,
  toResponse,
} from "./http";
import { Projects } from "./projects";

const COOKIE = "session";
const topic = (projectId: number) =>
  `project:${projectId}`;

interface Options {
  db: Database;
  port: number;
  secureCookies: boolean;
}

export function createApp(options: Options) {
  const { db, port, secureCookies } = options;
  const auth = new Auth(db);
  const projects = new Projects(db);
  const attempts = new RateLimiter(10, 15 * 60 * 1000);

  type Handler<P extends string> = (
    req: BunRequest<P>,
    user: User,
  ) => Response | Promise<Response>;

  /** Requires a session and checks where the request began */
  function authed<P extends string>(handler: Handler<P>) {
    return (req: BunRequest<P>) => {
      checkOrigin(req);
      const user = auth.findUser(req.cookies.get(COOKIE));
      if (!user)
        throw new HttpError(401, "Please log in");
      return handler(req, user);
    };
  }

  function requireMember(
    user: User,
    value: string,
  ): number {
    const id = Number(value);
    if (
      !Number.isInteger(id) ||
      !projects.isMember(user.id, id)
    ) {
      throw new HttpError(404, "Project not found");
    }
    return id;
  }

  /** Tells the members that something changed */
  function changed(projectId: number | null) {
    if (projectId === null) {
      throw new HttpError(404, "Task not found");
    }
    server.publish(topic(projectId), "changed");
    return new Response(null, { status: 204 });
  }

  async function credentials(req: Request) {
    checkOrigin(req);
    const body = await readBody(req);
    const email = cleanText(
      body.email,
      200,
    )?.toLowerCase();
    const { password } = body;
    if (
      !email?.includes("@") ||
      typeof password !== "string" ||
      password.length < LIMITS.passwordMin ||
      password.length > LIMITS.passwordMax
    ) {
      throw new HttpError(
        422,
        "Check the email and password",
      );
    }
    attempts.check(email);
    return { email, password };
  }

  const server = Bun.serve({
    port,
    maxRequestBodySize: 64 * 1024,
    routes: {
      "/": page,
      "/healthz": new Response("ok"),

      "/api/register": {
        POST: async (req) => {
          const { email, password } =
            await credentials(req);
          await auth.register(email, password);
          return new Response(null, { status: 202 });
        },
      },
      "/api/login": {
        POST: async (req) => {
          const { email, password } =
            await credentials(req);
          const token = await auth.login(email, password);
          if (!token)
            throw new HttpError(401, "Wrong credentials");
          req.cookies.set(COOKIE, token, {
            httpOnly: true,
            secure: secureCookies,
            sameSite: "lax",
            maxAge: 14 * 24 * 60 * 60,
          });
          return new Response(null, { status: 204 });
        },
      },
      "/api/logout": {
        POST: authed((req) => {
          auth.logout(req.cookies.get(COOKIE)!);
          req.cookies.delete(COOKIE);
          return new Response(null, { status: 204 });
        }),
      },

      "/api/projects": {
        GET: authed((_req, user) =>
          Response.json(projects.list(user.id)),
        ),
        POST: authed(async (req, user) => {
          const body = await readBody(req);
          const name = cleanText(
            body.name,
            LIMITS.projectName,
          );
          if (!name)
            throw new HttpError(422, "Write a name");
          const project = projects.create(user.id, name);
          return Response.json(project, { status: 201 });
        }),
      },
      "/api/projects/:id/members": {
        POST: authed<"/api/projects/:id/members">(
          async (req, user) => {
            const id = requireMember(user, req.params.id);
            const body = await readBody(req);
            const email = cleanText(body.email, 200);
            if (!email)
              throw new HttpError(422, "Write an email");
            projects.invite(id, email.toLowerCase());
            return new Response(null, { status: 202 });
          },
        ),
      },
      "/api/projects/:id/tasks": {
        GET: authed<"/api/projects/:id/tasks">(
          (req, user) => {
            const id = requireMember(user, req.params.id);
            return Response.json(
              projects.tasks(user.id, id),
            );
          },
        ),
        POST: authed<"/api/projects/:id/tasks">(
          async (req, user) => {
            const id = requireMember(user, req.params.id);
            const body = await readBody(req);
            const title = cleanText(
              body.title,
              LIMITS.title,
            );
            if (!title)
              throw new HttpError(422, "Write a title");
            const task = projects.addTask(id, title);
            changed(id);
            return Response.json(task, { status: 201 });
          },
        ),
      },
      "/api/tasks/:id": {
        PATCH: authed<"/api/tasks/:id">(
          async (req, user) => {
            const { done } = await readBody(req);
            if (typeof done !== "boolean") {
              throw new HttpError(
                422,
                "done must be true or false",
              );
            }
            const id = Number(req.params.id);
            return changed(
              projects.setDone(user.id, id, done),
            );
          },
        ),
        DELETE: authed<"/api/tasks/:id">((req, user) => {
          const id = Number(req.params.id);
          return changed(
            projects.deleteTask(user.id, id),
          );
        }),
      },

      "/api/projects/:id/live": (req, srv) => {
        checkOrigin(req);
        const user = auth.findUser(
          req.cookies.get(COOKIE),
        );
        if (!user)
          throw new HttpError(401, "Please log in");
        const id = requireMember(user, req.params.id);
        if (
          srv.upgrade(req, { data: { topic: topic(id) } })
        )
          return;
        throw new HttpError(426, "Expected a WebSocket");
      },
    },
    websocket: {
      data: {} as { topic: string },
      open: (ws) => void ws.subscribe(ws.data.topic),
      message() {}, // clients only listen
    },
    fetch: () =>
      toResponse(new HttpError(404, "Not found")),
    error: toResponse,
  });

  return { server, auth };
}
