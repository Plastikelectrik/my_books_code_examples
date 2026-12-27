import {
  afterAll,
  expect,
  mock,
  spyOn,
  test,
} from "bun:test";
import {
  createNotifier,
  sign,
  type Alert,
} from "../src/monitor/notify";

const received: { headers: Headers; body: string }[] = [];
const answers = [500, 200, 500, 500, 500];

const receiver = Bun.serve({
  port: 0,
  async fetch(req) {
    const body = await req.text();
    received.push({ headers: req.headers, body });
    return new Response(null, {
      status: answers.shift(),
    });
  },
});
afterAll(() => receiver.stop(true));

const notify = createNotifier({
  url: receiver.url.href,
  secret: "s3cret",
  delays: [0, 1, 1],
});
const alert: Alert = {
  type: "incident.opened",
  monitor: "Shop",
  reason: "HTTP 503",
  startedAt: 1,
  endedAt: null,
};

test("tries again and signs each attempt", async () => {
  spyOn(console, "warn").mockImplementation(() => {});
  expect(await notify(alert)).toBe(true);
  expect(received).toHaveLength(2);

  const { headers, body } = received[1]!;
  const time = headers.get("x-pulseboard-time");
  expect(JSON.parse(body)).toEqual(alert);
  expect(headers.get("x-pulseboard-signature")).toBe(
    sign("s3cret", `${time}.${body}`),
  );
});

test("gives up after three attempts", async () => {
  const log = spyOn(console, "error");
  log.mockImplementation(() => {});
  expect(await notify(alert)).toBe(false);
  expect(received).toHaveLength(5);
  expect(log.mock.calls[0]?.[0]).toContain("Shop");
  mock.restore();
});
