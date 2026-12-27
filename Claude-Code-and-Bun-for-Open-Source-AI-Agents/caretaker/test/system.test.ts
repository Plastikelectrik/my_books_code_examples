import { $ } from "bun";
import { expect, test } from "bun:test";
import { mkdtemp } from "node:fs/promises";
import { say, use } from "../src/model/fake";
import type { ModelResponse } from "../src/model/types";

const NEW_TEST = `import { expect, test } from "bun:test";
import { half } from "../../src/half";
test("half of 3", () => expect(half(3)).toBe(1.5));
`;
const triage = use("answer", {
  kind: "bug",
  missing: [],
});
const SCRIPT: Partial<ModelResponse>[] = [
  ...[triage, triage, triage],
  use("write_test", { content: NEW_TEST }),
  use("finish", {
    reproduced: "yes",
    symptom: "Expected: 1.5",
  }),
  say("Reproduced"),
  use("edit_file", {
    path: "src/half.ts",
    old_text: "Math.floor(n / 2)",
    new_text: "n / 2",
  }),
  use("finish", {
    title: "Keep decimals",
    explanation: "It cut",
  }),
  say("Done"),
];

test("from a webhook to a pull request", async () => {
  const base = await mkdtemp("/tmp/system-");
  const bare = `${base}/site/o/r.git`;
  const work = `${base}/work`;
  await Bun.write(
    `${work}/src/half.ts`,
    "export const half = (n: number) => Math.floor(n / 2);\n",
  );
  await Bun.write(`${work}/package.json`, "{}");
  const who = [
    "-c",
    "user.name=t",
    "-c",
    "user.email=t@t.t",
  ];
  await $`git init -q -b main && git add -A`
    .cwd(work)
    .quiet();
  await $`git ${who} commit -qm x`.cwd(work).quiet();
  await $`git clone -q --bare ${work} ${bare}`.quiet();

  let calls = 0;
  const modelServer = Bun.serve({
    port: 0,
    fetch() {
      const { content, stopReason } = SCRIPT[calls++]!;
      return Response.json({
        content,
        stop_reason: stopReason,
        usage: { input_tokens: 100, output_tokens: 10 },
      });
    },
  });
  const received: {
    path: string;
    body: { body: string };
  }[] = [];
  const forge = Bun.serve({
    port: 0,
    async fetch(request) {
      const path = new URL(request.url).pathname;
      if (
        request.headers.get("authorization") !==
        "Bearer t0ken-1"
      ) {
        return new Response("Who?", { status: 401 });
      }
      if (request.method === "POST") {
        const body = (await request.json()) as {
          body: string;
        };
        received.push({ path, body });
        return Response.json({
          id: 1,
          html_url: "https://x/pull/1",
        });
      }
      return path.endsWith("/issues/5")
        ? Response.json({
            title: "Decimals are lost",
            body: "v1. half(3) returns 1",
            user: { login: "ada" },
          })
        : Response.json([]);
    },
  });

  const start = async () => {
    const child = Bun.spawn(
      ["bun", `${import.meta.dir}/../src/main.ts`],
      {
        cwd: base,
        stdout: "pipe",
        env: {
          PATH: process.env.PATH,
          PORT: "0",
          MODEL: "m",
          MODEL_URL: modelServer.url.href,
          GITHUB_REPOSITORY: "o/r",
          GITHUB_TOKEN: "t0ken-1",
          GITHUB_API: forge.url.origin,
          GITHUB_URL: `file://${base}/site`,
          WEBHOOK_SECRET: "s3cret",
          PASSWORD: "pass-word",
        },
      },
    );
    let output = "";
    for await (const chunk of child.stdout) {
      output += new TextDecoder().decode(chunk);
      const url = output.match(/http:\S+/)?.[0];
      if (url) return { child, url };
    }
    throw new Error(`It did not start: ${output}`);
  };
  /** Waits for a job to arrive at a state */
  const until = async (url: string, state: string) => {
    for (let i = 0; i < 200; i++) {
      const count = await (
        await fetch(`${url}health`)
      ).json();
      if ((count as Record<string, number>)[state])
        return;
      await Bun.sleep(50);
    }
    throw new Error(`It never reached ${state}`);
  };

  // 1. The forge notifies that there is a new issue
  const first = await start();
  const body = JSON.stringify({
    action: "opened",
    issue: { number: 5 },
  });
  const notify = (secret: string) =>
    fetch(`${first.url}webhook`, {
      method: "POST",
      body,
      headers: {
        "x-hub-signature-256": `sha256=${new Bun.CryptoHasher(
          "sha256",
          secret,
        )
          .update(body)
          .digest("hex")}`,
      },
    });
  expect((await notify("another")).status).toBe(401);
  expect((await notify("s3cret")).status).toBe(202);
  await until(first.url, "waiting");
  expect(received).toEqual([]); // nothing public

  // 2. The server is restarted while it waits
  first.child.kill("SIGTERM");
  expect(await first.child.exited).toBe(0);
  const second = await start();

  // 3. A person looks at the page, and approves
  const Authorization = `Basic ${btoa("ada:pass-word")}`;
  expect((await fetch(second.url)).status).toBe(401);
  const page = await fetch(second.url, {
    headers: { Authorization },
  });
  const html = await page.text();
  expect(html).toContain("Keep decimals");
  expect(html).toContain("=&gt; n / 2;");
  const approve = (site: string) =>
    fetch(`${second.url}approvals/1`, {
      method: "POST",
      redirect: "manual",
      headers: { Authorization, "sec-fetch-site": site },
      body: new URLSearchParams({ state: "approved" }),
    });
  expect((await approve("cross-site")).status).toBe(403);
  expect((await approve("same-origin")).status).toBe(303);
  await until(second.url, "done");
  second.child.kill("SIGTERM");
  await second.child.exited;

  // 4. There is a branch, a proposal, and a comment
  expect(received.map((r) => r.path)).toEqual([
    "/repos/o/r/pulls",
    "/repos/o/r/issues/5/comments",
  ]);
  expect(received[1]!.body.body).toContain(
    "https://x/pull/1",
  );
  const branch = "caretaker/issue-5:src/half.ts";
  const code = await $`git show ${branch}`
    .cwd(bare)
    .text();
  expect(code).toContain("=> n / 2;");
  // 5. And after the restart, no call was paid for twice
  expect(calls).toBe(SCRIPT.length);
  await modelServer.stop(true);
  await forge.stop(true);
}, 60_000);
