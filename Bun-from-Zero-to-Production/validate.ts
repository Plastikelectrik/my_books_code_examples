export interface NewTask {
  title: string;
  priority: "low" | "normal" | "high";
}

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Record<string, string> };

const PRIORITIES = ["low", "normal", "high"] as const;

export function parseNewTask(
  input: unknown,
): Result<NewTask> {
  if (
    typeof input !== "object" ||
    input === null ||
    Array.isArray(input)
  ) {
    return {
      ok: false,
      errors: { body: "Must be an object" },
    };
  }

  const data = input as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const title =
    typeof data.title === "string"
      ? data.title.trim()
      : "";
  if (title.length < 1 || title.length > 120) {
    errors.title = "Must have 1 to 120 characters";
  }

  const priority = PRIORITIES.find(
    (p) => p === (data.priority ?? "normal"),
  );
  if (!priority) {
    const valid = PRIORITIES.join(", ");
    errors.priority = `Must be one of ${valid}`;
  }

  if (Object.keys(errors).length > 0 || !priority) {
    return { ok: false, errors };
  }
  return { ok: true, value: { title, priority } };
}
