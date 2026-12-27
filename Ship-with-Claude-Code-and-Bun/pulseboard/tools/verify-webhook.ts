import { timingSafeEqual } from "node:crypto";

const FIVE_MINUTES = 300; // seconds

/** Pass the body exactly as it arrived, before parsing it */
export function isAuthentic(
  secret: string,
  headers: Headers,
  body: string,
  nowSec = Date.now() / 1000,
): boolean {
  const time = headers.get("x-pulseboard-time") ?? "";
  const received =
    headers.get("x-pulseboard-signature") ?? "";
  if (!/^\d{1,12}$/.test(time)) return false;
  if (Math.abs(nowSec - Number(time)) > FIVE_MINUTES)
    return false;

  const expected = new Bun.CryptoHasher("sha256", secret)
    .update(`${time}.${body}`)
    .digest();
  const given = Buffer.from(received, "hex");
  return (
    given.length === expected.length &&
    timingSafeEqual(given, expected)
  );
}
