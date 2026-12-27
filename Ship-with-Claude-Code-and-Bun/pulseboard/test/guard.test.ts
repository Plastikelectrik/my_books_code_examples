import { expect, test } from "bun:test";
import { createUrlGuard } from "../src/monitor/guard";

const DNS: Record<string, string[]> = {
  "good.example": ["93.184.215.14"],
  "both.example": ["93.184.215.14", "10.0.0.5"],
  "intranet.example": ["10.0.0.5"],
  "empty.example": [],
};
const guard = createUrlGuard(async (host) => {
  const answer = DNS[host];
  if (!answer) throw new Error("ENOTFOUND");
  return answer;
});

test.each([
  "https://good.example/",
  "http://93.184.215.14:8080/",
  "http://[2606:2800:21f:cb07:6820:80da:af6b:8b2c]/",
])("accepts %s", async (url) => {
  await guard(url);
});

test.each([
  "http://127.0.0.1/",
  "http://127.1/", // the short form
  "http://2130706433/", // the same, as a number
  "http://0x7f.0.0.1/", // and in hexadecimal
  "http://0.0.0.0/",
  "http://10.0.0.5/",
  "http://172.20.1.1/",
  "http://192.168.1.1/",
  "http://169.254.169.254/latest/meta-data/",
  "http://[::1]/",
  "http://[::ffff:10.0.0.5]/",
  "http://[fd00::1]/",
  "http://[fe80::1]/",
  "http://[2002:a00:5::]/",
  "http://intranet.example/",
  "http://both.example/", // one good address is not enough
  "http://empty.example/",
  "http://missing.example/",
])("refuses %s", async (url) => {
  await expect(guard(url)).rejects.toThrow("url: ");
});
