import { must, run } from "../../kit/run";

export interface Release {
  version: string;
  /** Milliseconds */
  published: number;
}
export interface Advisory {
  name: string;
  title: string;
  severity: string;
  /** The versions that have the problem, like "<1.1.0" */
  vulnerable: string;
}

export const registryUrl = () =>
  process.env.BUN_CONFIG_REGISTRY ??
  "https://registry.npmjs.org";

export async function releases(
  name: string,
): Promise<Release[]> {
  // "@scope/name" travels as "@scope%2fname"
  const path = name.replace("/", "%2f");
  const response = await fetch(
    new URL(path, registryUrl()),
    {
      signal: AbortSignal.timeout(30_000),
    },
  );
  if (!response.ok) {
    throw new Error(
      `${name}: the registry says ${response.status}`,
    );
  }
  const { versions, time = {} } =
    (await response.json()) as {
      versions: Record<string, { deprecated?: string }>;
      time?: Record<string, string>;
    };
  return Object.entries(versions)
    .filter(
      ([v, info]) => !v.includes("-") && !info.deprecated,
    )
    .map(([version]) => ({
      version,
      published: Date.parse(time[version] ?? "") || 0,
    }))
    .sort((a, b) =>
      Bun.semver.order(a.version, b.version),
    );
}

export async function advisories(
  cwd: string,
): Promise<Advisory[]> {
  // It ends with 1 when it finds something. It is not a failure
  const { out, err } = await run(
    ["bun", "audit", "--json"],
    { cwd },
  );
  let report: Record<
    string,
    {
      title: string;
      severity: string;
      vulnerable_versions: string;
    }[]
  >;
  try {
    report = JSON.parse(out.slice(out.indexOf("{")));
  } catch {
    // "We could not look" must never become "there is nothing"
    throw new Error(
      `bun audit did not answer: ${err.trim()}`,
    );
  }
  return Object.entries(report).flatMap(([name, list]) =>
    list.map((a) => ({
      name,
      title: a.title,
      severity: a.severity,
      vulnerable: a.vulnerable_versions,
    })),
  );
}

export interface Installed {
  name: string;
  version: string;
}

/** What is installed, and not what package.json wishes */
export async function installed(
  cwd: string,
): Promise<Installed[]> {
  const { dependencies = {}, devDependencies = {} } =
    await Bun.file(`${cwd}/package.json`).json();
  const names = Object.keys({
    ...dependencies,
    ...devDependencies,
  });
  await must(
    [
      "bun",
      "install",
      "--frozen-lockfile",
      "--ignore-scripts",
    ],
    { cwd },
  );
  return Promise.all(
    names.map(async (name) => {
      const file = `${cwd}/node_modules/${name}/package.json`;
      const { version } = await Bun.file(file).json();
      return { name, version };
    }),
  );
}
