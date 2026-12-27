export type Shape =
  | {
      type: "string";
      enum?: readonly string[];
      about?: string;
    }
  | {
      type: "integer";
      min?: number;
      max?: number;
      about?: string;
    }
  | { type: "boolean"; about?: string }
  | {
      type: "array";
      items: Shape;
      max?: number;
      about?: string;
    }
  | { type: "object"; fields: { [name: string]: Shape } };

/** The TypeScript type of what a shape describes */
export type From<S> = S extends {
  enum: readonly (infer E)[];
}
  ? E
  : S extends { type: "string" }
    ? string
    : S extends { type: "integer" }
      ? number
      : S extends { type: "boolean" }
        ? boolean
        : S extends { type: "array"; items: infer I }
          ? From<I>[]
          : S extends { type: "object"; fields: infer F }
            ? { -readonly [K in keyof F]: From<F[K]> }
            : never;

/** What Claude Code receives with --json-schema */
export function toJsonSchema(shape: Shape): object {
  switch (shape.type) {
    case "object": {
      const entries = Object.entries(shape.fields);
      return {
        type: "object",
        properties: Object.fromEntries(
          entries.map(([name, s]) => [
            name,
            toJsonSchema(s),
          ]),
        ),
        required: entries.map(([name]) => name),
        additionalProperties: false,
      };
    }
    case "array":
      return {
        type: "array",
        items: toJsonSchema(shape.items),
        description: shape.about,
      };
    case "integer":
      return {
        type: "integer",
        minimum: shape.min,
        maximum: shape.max,
        description: shape.about,
      };
    case "string":
      return {
        type: "string",
        enum: shape.enum,
        description: shape.about,
      };
    case "boolean":
      return {
        type: "boolean",
        description: shape.about,
      };
  }
}

/** Everything that is wrong with a value. Empty means fine */
export function faults(
  shape: Shape,
  value: unknown,
  at = "answer",
): string[] {
  switch (shape.type) {
    case "string":
      if (typeof value !== "string")
        return [`${at}: not a text`];
      return shape.enum && !shape.enum.includes(value)
        ? [
            `${at}: must be one of ${shape.enum.join(", ")}`,
          ]
        : [];
    case "integer": {
      const { min = -Infinity, max = Infinity } = shape;
      const isFine =
        Number.isInteger(value) &&
        (value as number) >= min &&
        (value as number) <= max;
      return isFine
        ? []
        : [`${at}: must be from ${min} to ${max}`];
    }
    case "boolean":
      return typeof value === "boolean"
        ? []
        : [`${at}: not a boolean`];
    case "array": {
      if (!Array.isArray(value))
        return [`${at}: not a list`];
      const { max = 50 } = shape;
      if (value.length > max)
        return [`${at}: more than ${max}`];
      return value.flatMap((v, i) =>
        faults(shape.items, v, `${at}[${i}]`),
      );
    }
    case "object": {
      if (typeof value !== "object" || value === null) {
        return [`${at}: not an object`];
      }
      const given = value as Record<string, unknown>;
      const extra = Object.keys(given)
        .filter(
          (name) => !Object.hasOwn(shape.fields, name),
        )
        .map((name) => `${at}.${name}: is not expected`);
      return Object.entries(shape.fields)
        .flatMap(([name, s]) =>
          faults(s, given[name], `${at}.${name}`),
        )
        .concat(extra);
    }
  }
}
