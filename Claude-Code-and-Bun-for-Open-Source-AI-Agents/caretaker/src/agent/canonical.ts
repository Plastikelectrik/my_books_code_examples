/** Sorts the keys, so that equal inputs are equal texts */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(canonical).join()}]`;
  }
  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value).sort(
      ([a], [b]) => (a < b ? -1 : 1),
    );
    return `{${entries
      .map(([k, v]) => `${k}:${canonical(v)}`)
      .join()}}`;
  }
  return JSON.stringify(value) ?? "undefined";
}
