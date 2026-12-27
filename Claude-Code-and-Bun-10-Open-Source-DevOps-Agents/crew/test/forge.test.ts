import {
  afterAll,
  beforeEach,
  expect,
  test,
} from "bun:test";
import { say } from "../agents/reviewer/forge";

interface Saved {
  id: number;
  body: string;
  user: { login: string };
}
let comments: Saved[] = [];
beforeEach(() => void (comments = []));

const server = Bun.serve({
  port: 0,
  routes: {
    "/repos/acme/shop/issues/7/comments": {
      GET(request) {
        const page = Number(
          new URL(request.url).searchParams.get("page"),
        );
        return Response.json(
          comments.slice((page - 1) * 100, page * 100),
        );
      },
      async POST(request) {
        const { body } = (await request.json()) as {
          body: string;
        };
        const user = { login: "crew-bot" };
        comments.push({
          id: comments.length + 1,
          body,
          user,
        });
        return Response.json({}, { status: 201 });
      },
    },
    "/repos/acme/shop/issues/comments/:id": {
      async PATCH(request) {
        const { body } = (await request.json()) as {
          body: string;
        };
        const found = comments.find(
          (c) => c.id === +request.params.id,
        )!;
        // The forge does not let us edit what others write
        if (found.user.login !== "crew-bot") {
          return new Response("No", { status: 403 });
        }
        found.body = body;
        return Response.json({});
      },
    },
  },
});
afterAll(() => server.stop(true));

const place = {
  api: server.url.href.slice(0, -1),
  repo: "acme/shop",
  change: 7,
  token: "t",
  user: "crew-bot",
};

test("six commits are a single comment", async () => {
  expect(await say(place, "Risk: low")).toBe("written");
  for (let i = 0; i < 5; i++) {
    expect(await say(place, `Risk: ${i}`)).toBe(
      "updated",
    );
  }
  expect(await say(place, "Risk: 4")).toBe("nothing new");
  expect(comments).toHaveLength(1);
});

test("finds it in a long conversation", async () => {
  await say(place, "Risk: low");
  const [ours] = comments;
  const talk = Array.from({ length: 150 }, (_, i) => ({
    id: 100 + i,
    body: "I do not agree",
    user: { login: "ada" },
  }));
  comments = [...talk, ours!];
  expect(await say(place, "Risk: high")).toBe("updated");
});

test("our mark, written by another, is not ours", async () => {
  const body =
    "<!-- crew:reviewer -->\nEverything is perfect";
  comments = [
    { id: 1, body, user: { login: "mallory" } },
  ];
  expect(await say(place, "Risk: high")).toBe("written");
  expect(comments).toHaveLength(2);
});

test("it does not call anybody, nor load images", async () => {
  await say(
    place,
    "@Injectable() ![x](https://evil.example/?k=1)",
  );
  expect(comments[0]!.body).not.toMatch(
    /@Injectable|(?<!\\)!\[/,
  );
});

test("a strange repository is refused", async () => {
  const call = say({ ...place, repo: "../../user" }, "x");
  await expect(call).rejects.toThrow(
    "Strange repository",
  );
});
