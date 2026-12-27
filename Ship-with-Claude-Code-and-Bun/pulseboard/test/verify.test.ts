import { expect, test } from "bun:test";
import { sign } from "../src/monitor/notify";
import { isAuthentic } from "../tools/verify-webhook";

const NOW = 1_800_000_000;
const BODY = '{"type":"incident.opened"}';

function request(
  time: string,
  body: string,
  secret = "s3cret",
) {
  return new Headers({
    "X-Pulseboard-Time": time,
    "X-Pulseboard-Signature": sign(
      secret,
      `${time}.${body}`,
    ),
  });
}
const check = (headers: Headers, body = BODY) =>
  isAuthentic("s3cret", headers, body, NOW);

test("accepts what Pulseboard sends", () => {
  expect(check(request(`${NOW - 10}`, BODY))).toBe(true);
});
test("refuses another secret", () => {
  expect(check(request(`${NOW}`, BODY, "guess"))).toBe(
    false,
  );
});
test("refuses a changed body", () => {
  const changed = BODY.replace("opened", "closed");
  expect(check(request(`${NOW}`, BODY), changed)).toBe(
    false,
  );
});
test("refuses an old message", () => {
  expect(check(request(`${NOW - 301}`, BODY))).toBe(
    false,
  );
});
test("refuses missing or strange headers", () => {
  expect(check(new Headers())).toBe(false);
  expect(check(request("1e9", BODY))).toBe(false);
});
