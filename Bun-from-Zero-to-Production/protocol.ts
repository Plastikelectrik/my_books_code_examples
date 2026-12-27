export type ClientMessage =
  | { type: "task.add"; title: string }
  | { type: "task.done"; id: number };

export type ServerMessage =
  | { type: "task.added"; id: number; title: string }
  | { type: "task.completed"; id: number; by: string }
  | { type: "error"; message: string };

export function parseClientMessage(
  raw: string | Buffer,
): ClientMessage | null {
  let value: unknown;
  try {
    value = JSON.parse(String(raw));
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null)
    return null;

  const m = value as Record<string, unknown>;
  if (
    m.type === "task.add" &&
    typeof m.title === "string"
  ) {
    const title = m.title.trim();
    return title && title.length <= 120
      ? { type: "task.add", title }
      : null;
  }
  if (m.type === "task.done" && Number.isInteger(m.id)) {
    return { type: "task.done", id: m.id as number };
  }
  return null;
}
