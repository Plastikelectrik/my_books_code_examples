export type Action =
  "create" | "update" | "delete" | "replace" | "none";

export interface Attribute {
  path: string;
  before: string;
  after: string;
}
export interface Change {
  address: string;
  type: string;
  action: Action;
  attributes: Attribute[];
  /** The attributes that force a replacement */
  forcedBy: string[];
}

interface RawChange {
  address: string;
  type: string;
  mode: string;
  change: {
    actions: string[];
    before: unknown;
    after: unknown;
    after_unknown?: unknown;
    before_sensitive?: unknown;
    after_sensitive?: unknown;
    replace_paths?: (string | number)[][];
  };
}

function actionOf(actions: string[]): Action {
  if (actions.length === 2) return "replace"; // in any order
  const [only] = actions;
  if (
    only === "create" ||
    only === "update" ||
    only === "delete"
  ) {
    return only;
  }
  return "none"; // "no-op" and "read"
}

type Flat = Map<string, string>;

/** { a: { b: 1 } } becomes "a.b" -> "1" */
function flatten(
  value: unknown,
  secret: unknown,
  path = "",
): Flat {
  if (secret === true)
    return new Map([[path, "(sensitive)"]]);
  if (typeof value !== "object" || value === null) {
    return new Map([
      [path, JSON.stringify(value) ?? "null"],
    ]);
  }
  const marks = (secret ?? {}) as Record<string, unknown>;
  return new Map(
    Object.entries(value).flatMap(([key, inner]) => [
      ...flatten(
        inner,
        marks[key],
        path ? `${path}.${key}` : key,
      ),
    ]),
  );
}

export function readPlan(json: string): Change[] {
  const { format_version = "", resource_changes = [] } =
    JSON.parse(json) as {
      format_version?: string;
      resource_changes?: RawChange[];
    };
  if (!format_version.startsWith("1.")) {
    throw new Error(
      `Unknown format of plan: "${format_version}"`,
    );
  }
  return resource_changes
    .filter((r) => r.mode === "managed")
    .map(({ address, type, change }) => {
      const before = flatten(
        change.before,
        change.before_sensitive,
      );
      const after = flatten(
        change.after,
        change.after_sensitive,
      );
      const later = flatten(
        change.after_unknown ?? {},
        undefined,
      );
      const names = new Set([
        ...before.keys(),
        ...after.keys(),
        ...later.keys(),
      ]);
      const attributes = [...names]
        .filter(Boolean)
        .map((path) => ({
          path,
          before: before.get(path) ?? "(nothing)",
          after:
            later.get(path) === "true"
              ? "(known after apply)"
              : (after.get(path) ?? "(nothing)"),
        }))
        .filter((a) => a.before !== a.after);
      return {
        address,
        type,
        action: actionOf(change.actions),
        attributes,
        forcedBy: (change.replace_paths ?? []).map((p) =>
          p.join("."),
        ),
      };
    })
    .filter((c) => c.action !== "none");
}
