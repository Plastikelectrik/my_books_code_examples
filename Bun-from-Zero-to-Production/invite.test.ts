import { expect, mock, test } from "bun:test";

type SendEmail = (
  to: string,
  text: string,
) => Promise<void>;

async function invite(emails: string[], send: SendEmail) {
  const unique = new Set(
    emails.map((e) => e.toLowerCase()),
  );
  const failed: string[] = [];
  for (const email of unique) {
    try {
      await send(email, "You are invited to TaskForge");
    } catch {
      failed.push(email);
    }
  }
  return { sent: unique.size - failed.length, failed };
}

test("does not write twice to the same person", async () => {
  const send = mock<SendEmail>(async () => {});
  await invite(["ana@x.com", "ANA@x.com"], send);

  expect(send).toHaveBeenCalledTimes(1);
  expect(send.mock.calls[0]![0]).toBe("ana@x.com");
});

test("continues if one of them fails", async () => {
  const send = mock<SendEmail>(async (to) => {
    if (to === "bad@x.com") throw new Error("Rejected");
  });
  const result = await invite(
    ["bad@x.com", "leo@x.com"],
    send,
  );
  expect(result).toEqual({
    sent: 1,
    failed: ["bad@x.com"],
  });
});
