import { afterEach, expect, test } from "bun:test";
import { createHttpModel } from "../src/model/http";

const GOOD = {
  content: [{ type: "text", text: "hello" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 5, output_tokens: 1 },
};
const ASK = {
  system: "Be brief.",
  messages: [
    {
      role: "user" as const,
      content: [{ type: "text" as const, text: "hi" }],
    },
  ],
};

let server: ReturnType<typeof Bun.serve>;
const waits: number[] = [];
let bodies: Record<string, unknown>[] = [];

/** A server that gives these answers, in order */
function modelFor(answers: (() => Response)[]) {
  waits.length = 0;
  bodies = [];
  server = Bun.serve({
    port: 0,
    async fetch(req) {
      bodies.push(
        (await req.json()) as Record<string, unknown>,
      );
      return answers.shift()!();
    },
  });
  return createHttpModel({
    baseUrl: server.url.href,
    model: "test",
    cache: true,
    sleep: async (ms) => waits.push(ms),
  });
}
afterEach(() => server.stop(true));

const ok = () => Response.json(GOOD);
const fail =
  (status: number, headers = {}) =>
  () =>
    new Response("no", { status, headers });

test("sends the request and reads the answer", async () => {
  const model = modelFor([ok]);
  const answer = await model.complete(ASK);
  expect(answer.stopReason).toBe("end_turn");
  expect(answer.usage.input).toBe(5);
  expect(bodies[0]).toMatchObject({
    model: "test",
    system: "Be brief.",
    max_tokens: 4096,
  });
  expect(bodies[0]).not.toHaveProperty("tools");
});

test("waits and tries again, as the server asks", async () => {
  const slow = fail(429, { "retry-after": "7" });
  const model = modelFor([slow, fail(529), ok]);
  await model.complete(ASK);
  expect(bodies).toHaveLength(3);
  expect(waits[0]).toBe(7000);
  expect(waits[1]).toBeWithin(1500, 2501);
});

test("does not retry a wrong request", async () => {
  const model = modelFor([fail(400), ok]);
  await expect(model.complete(ASK)).rejects.toThrow(
    "HTTP 400",
  );
  expect(bodies).toHaveLength(1);
});

test("gives up after four attempts", async () => {
  const model = modelFor(Array(9).fill(fail(500)));
  await expect(model.complete(ASK)).rejects.toThrow(
    "HTTP 500",
  );
  expect(bodies).toHaveLength(4);
});

test("stops when it is asked to", async () => {
  const model = modelFor([
    () => new Response(new ReadableStream({})),
  ]);
  const stop = new AbortController();
  setTimeout(() => stop.abort(new Error("enough")), 20);
  const answer = model.complete(ASK, stop.signal);
  await expect(answer).rejects.toThrow("enough");
});
