import type {
  Advisory,
  Installed,
  Release,
} from "./registry";

export interface Update {
  name: string;
  from: string;
  to: string;
  size: "patch" | "minor" | "major";
  /** The hole that it closes, if there is one */
  closes: string | null;
}

const parts = (version: string) =>
  version.split(".").map(Number);

export function sizeOf(
  from: string,
  to: string,
): Update["size"] {
  const [a, b] = [parts(from), parts(to)];
  // Before 1.0, a change in the second number may break things
  if (a[0] !== b[0] || (a[0] === 0 && a[1] !== b[1]))
    return "major";
  return a[1] !== b[1] ? "minor" : "patch";
}

export interface Facts {
  installed: Installed[];
  releases: Record<string, Release[]>;
  advisories: Advisory[];
}

export function plan(
  facts: Facts,
  options: { now?: number; restDays?: number } = {},
): Update[] {
  const { now = Date.now(), restDays = 7 } = options;
  const rested = now - restDays * 86_400_000;
  const updates: Update[] = [];

  for (const { name, version: from } of facts.installed) {
    const newer = (facts.releases[name] ?? []).filter(
      (r) => Bun.semver.order(r.version, from) > 0,
    );
    const add = (
      to: string | undefined,
      closes: string | null,
    ) => {
      if (
        !to ||
        updates.some(
          (u) => u.name === name && u.to === to,
        )
      ) {
        return;
      }
      updates.push({
        name,
        from,
        to,
        size: sizeOf(from, to),
        closes,
      });
    };

    const hole = facts.advisories.find(
      (a) =>
        a.name === name &&
        Bun.semver.satisfies(from, a.vulnerable),
    );
    if (hole) {
      // The smallest jump that closes it, although it is recent
      const safe = newer.find(
        (r) =>
          !Bun.semver.satisfies(
            r.version,
            hole.vulnerable,
          ),
      );
      add(
        safe?.version,
        `${hole.title} (${hole.severity})`,
      );
      continue;
    }
    const calm = newer.filter(
      (r) => r.published <= rested,
    );
    const small = calm.filter(
      (r) => sizeOf(from, r.version) !== "major",
    );
    add(small.at(-1)?.version, null);
    const large = calm.at(-1);
    if (
      large &&
      sizeOf(from, large.version) === "major"
    ) {
      add(large.version, null);
    }
  }
  return updates;
}

/** Holes alone, small ones together, large ones alone */
export function batches(updates: Update[]): Update[][] {
  const holes = updates.filter((u) => u.closes);
  const rest = updates.filter((u) => !u.closes);
  const small = rest.filter((u) => u.size !== "major");
  const large = rest.filter((u) => u.size === "major");
  return [
    ...holes.map((u) => [u]),
    ...(small.length ? [small] : []),
    ...large.map((u) => [u]),
  ];
}
