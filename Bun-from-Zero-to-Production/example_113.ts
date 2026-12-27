import { timingSafeEqual } from "node:crypto";

function sign(body: string, secret: string) {
  return new Bun.CryptoHasher("sha256", secret)
    .update(body)
    .digest();
}

function isAuthentic(
  body: string,
  hex: string,
  secret: string,
) {
  const expected = sign(body, secret);
  const received = Buffer.from(hex, "hex");
  return (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  );
}

const body = '{"event":"payment","amount":50}';
const signature = sign(body, "shared-secret").toString(
  "hex",
);

console.log(
  isAuthentic(body, signature, "shared-secret"),
);
const changed = body.replace("50", "5000");
console.log(
  isAuthentic(changed, signature, "shared-secret"),
);
