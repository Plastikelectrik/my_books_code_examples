export type Parsed<T> =
  { ok: true; value: T } | { ok: false; error: string };

export interface Schema<T> {
  json: object;
  optional?: boolean;
  parse(value: unknown, path?: string): Parsed<T>;
}
export type ObjectSchema = Schema<
  Record<string, unknown>
> & {
  shape: Record<string, Schema<unknown>>;
};
type Shape = Record<string, Schema<unknown>>;
type TypeOf<S> = S extends Schema<infer T> ? T : never;
/** The TypeScript type of what a schema accepts */
export type Infer<S extends { shape: Shape }> = {
  [K in keyof S["shape"]]: TypeOf<S["shape"][K]>;
};

const bad = (path: string, what: string) => ({
  ok: false as const,
  error: `${path || "input"}: ${what}`,
});
const good = <T>(value: T) => ({
  ok: true as const,
  value,
});

export const s = {
  string(
    description: string,
    max = 100_000,
  ): Schema<string> {
    return {
      json: { type: "string", description },
      parse(value, path = "") {
        if (typeof value !== "string") {
          return bad(path, "must be a text");
        }
        if (value.length > max) {
          return bad(
            path,
            `must have at most ${max} characters`,
          );
        }
        return good(value);
      },
    };
  },

  integer(
    description: string,
    min: number,
    max: number,
  ): Schema<number> {
    return {
      json: {
        type: "integer",
        description,
        minimum: min,
        maximum: max,
      },
      parse(value, path = "") {
        const isRight =
          Number.isInteger(value) &&
          (value as number) >= min &&
          (value as number) <= max;
        return isRight
          ? good(value as number)
          : bad(
              path,
              `must be an integer from ${min} to ${max}`,
            );
      },
    };
  },

  oneOf<const T extends string>(
    description: string,
    options: readonly T[],
  ): Schema<T> {
    return {
      json: { enum: options, description },
      parse(value, path = "") {
        return options.includes(value as T)
          ? good(value as T)
          : bad(
              path,
              `must be one of: ${options.join(", ")}`,
            );
      },
    };
  },

  list<T>(
    description: string,
    item: Schema<T>,
  ): Schema<T[]> {
    return {
      json: {
        type: "array",
        description,
        items: item.json,
      },
      parse(value, path = "") {
        if (!Array.isArray(value))
          return bad(path, "must be a list");
        const result: T[] = [];
        for (const [i, element] of value.entries()) {
          const parsed = item.parse(
            element,
            `${path}[${i}]`,
          );
          if (!parsed.ok) return parsed;
          result.push(parsed.value);
        }
        return good(result);
      },
    };
  },

  optional<T>(schema: Schema<T>): Schema<T | undefined> {
    return {
      json: schema.json,
      optional: true,
      parse: (value, path) =>
        value === undefined || value === null
          ? good(undefined)
          : schema.parse(value, path),
    };
  },

  object<S extends Shape>(shape: S) {
    const required = Object.keys(shape).filter(
      (key) => !shape[key]!.optional,
    );
    return {
      shape,
      json: {
        type: "object",
        properties: Object.fromEntries(
          Object.entries(shape).map(([key, v]) => [
            key,
            v.json,
          ]),
        ),
        required,
        additionalProperties: false,
      },
      parse(
        value: unknown,
        path = "",
      ): Parsed<Infer<{ shape: S }>> {
        if (
          typeof value !== "object" ||
          value === null ||
          Array.isArray(value)
        ) {
          return bad(path, "must be an object");
        }
        const input = value as Record<string, unknown>;
        const extra = Object.keys(input).find(
          (key) => !Object.hasOwn(shape, key),
        );
        if (extra) {
          const names = Object.keys(shape).join(", ");
          return bad(
            extra,
            `does not exist. Use: ${names}`,
          );
        }
        const result: Record<string, unknown> = {};
        for (const [key, schema] of Object.entries(
          shape,
        )) {
          const at = path ? `${path}.${key}` : key;
          const parsed = schema.parse(input[key], at);
          if (!parsed.ok) return parsed;
          result[key] = parsed.value;
        }
        return good(result as Infer<{ shape: S }>);
      },
    };
  },
};
