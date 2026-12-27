import { mkdtemp } from "node:fs/promises";
import { must } from "../kit/run";

type Files = Record<string, string>;
const DAY = 86_400_000;
export const NOW = Date.parse("2027-02-01T09:00:00Z");

/** name -> version -> [days since publication, files] */
const PACKAGES: Record<
  string,
  Record<string, [number, Files]>
> = {
  money: {
    "1.0.0": [
      400,
      {
        "index.js":
          "export const euro = (n) => n + ' €';",
      },
    ],
    "1.0.1": [
      20,
      {
        "index.js":
          "export const euro = (n) => n + ' €';",
      },
    ],
    "1.1.0": [
      9,
      {
        "index.js":
          "export const euro = (n) => n + ' €';",
      },
    ],
  },
  dates: {
    "2.0.0": [
      300,
      {
        "index.js":
          "export const day = (d) => d.slice(0, 10);",
      },
    ],
    // A patch that breaks something
    "2.0.1": [
      30,
      {
        "index.js":
          "export const day = (d) => d.slice(0, 9);",
      },
    ],
  },
  words: {
    "3.1.0": [
      300,
      {
        "index.js":
          "export const up = (t) => t.toUpperCase();",
      },
    ],
    "3.2.0": [
      40,
      {
        "index.js":
          "export const up = (t) => t.toUpperCase();",
      },
    ],
    // Published yesterday: too soon
    "3.2.1": [
      1,
      { "index.js": "throw new Error('malware')" },
    ],
  },
  links: {
    "1.4.0": [
      200,
      {
        "index.js":
          "export const slug = (t) => t.replaceAll(' ', '-');",
      },
    ],
    "2.0.0": [
      60,
      {
        "index.js":
          "export const slugify = ({ text }) => text.replaceAll(' ', '-');",
        "CHANGELOG.md":
          "# 2.0.0\n\n`slug(text)` is now `slugify({ text })`.\n",
      },
    ],
  },
};

async function pack(
  name: string,
  version: string,
  files: Files,
) {
  const root = await mkdtemp("/tmp/pack-");
  const info = {
    name,
    version,
    type: "module",
    main: "index.js",
  };
  await Bun.write(
    `${root}/package/package.json`,
    JSON.stringify(info),
  );
  for (const [path, text] of Object.entries(files)) {
    await Bun.write(`${root}/package/${path}`, text);
  }
  await must(["tar", "czf", "x.tgz", "package"], {
    cwd: root,
  });
  return Bun.file(`${root}/x.tgz`).bytes();
}

export async function startRegistry() {
  const tarballs = new Map<
    string,
    Uint8Array<ArrayBuffer>
  >();
  for (const [name, versions] of Object.entries(
    PACKAGES,
  )) {
    for (const [version, [, files]] of Object.entries(
      versions,
    )) {
      const bytes = await pack(name, version, files);
      tarballs.set(
        `/${name}/-/${name}-${version}.tgz`,
        bytes,
      );
    }
  }
  const server: Bun.Server<undefined> = Bun.serve({
    port: 0,
    fetch(request): Response {
      const { pathname } = new URL(request.url);
      const tarball = tarballs.get(pathname);
      if (tarball) return new Response(tarball);
      if (pathname.endsWith("/advisories/bulk")) {
        return Response.json({
          money: [
            {
              id: 1,
              url: "https://example.org/1",
              title: "Euros can be forged",
              severity: "high",
              vulnerable_versions: "<1.0.1",
              cwe: [],
              cvss: { score: 8, vectorString: null },
            },
          ],
        });
      }
      const name = pathname.slice(1);
      const versions = PACKAGES[name];
      if (!versions)
        return new Response("Not found", { status: 404 });
      const path = (v: string) =>
        `/${name}/-/${name}-${v}.tgz`;
      return Response.json({
        name,
        "dist-tags": {
          latest: Object.keys(versions).at(-1),
        },
        time: Object.fromEntries(
          Object.entries(versions).map(([v, [days]]) => [
            v,
            new Date(NOW - days * DAY).toISOString(),
          ]),
        ),
        versions: Object.fromEntries(
          Object.keys(versions).map((version) => [
            version,
            {
              name,
              version,
              dist: {
                tarball: new URL(
                  path(version),
                  server.url,
                ).href,
                integrity: `sha512-${new Bun.CryptoHasher(
                  "sha512",
                )
                  .update(tarballs.get(path(version))!)
                  .digest("base64")}`,
              },
            },
          ]),
        ),
      });
    },
  });
  process.env.BUN_CONFIG_REGISTRY = server.url.href;
  return server;
}

/** A shop that uses the four packages, in old versions */
export async function oldShop(): Promise<string> {
  const root = await mkdtemp("/tmp/oldshop-");
  const files = {
    ".gitignore": "node_modules\n",
    "package.json": JSON.stringify({
      name: "shop",
      type: "module",
      dependencies: {
        money: "1.0.0",
        dates: "2.0.0",
        words: "3.1.0",
        links: "1.4.0",
      },
    }),
    "page.ts": `// @ts-nocheck
import { day } from "dates";
import { slug } from "links";
import { euro } from "money";
import { up } from "words";
export const title = (t: string) => up(t);
export const price = (n: number) => euro(n);
export const when = (d: string) => day(d);
export const link = (t: string) => slug(t);
`,
    "page.test.ts": `import { expect, test } from "bun:test";
import { link, price, title, when } from "./page";
test("page", () => {
  expect(title("tea")).toBe("TEA");
  expect(price(3)).toBe("3 €");
  expect(when("2027-01-12T10:00")).toBe("2027-01-12");
  expect(link("green tea")).toBe("green-tea");
});
`,
  };
  for (const [path, text] of Object.entries(files)) {
    await Bun.write(`${root}/${path}`, text);
  }
  const env = {
    BUN_CONFIG_REGISTRY: process.env.BUN_CONFIG_REGISTRY,
  };
  await must(["bun", "install"], { cwd: root, env });
  const who = [
    "-c",
    "user.name=t",
    "-c",
    "user.email=t@t.t",
  ];
  await must(["git", "init", "-q", "-b", "main"], {
    cwd: root,
  });
  await must(["git", "add", "-A"], { cwd: root });
  await must(["git", ...who, "commit", "-qm", "start"], {
    cwd: root,
  });
  return root;
}
