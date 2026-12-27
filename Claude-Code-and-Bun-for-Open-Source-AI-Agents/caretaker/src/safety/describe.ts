import type { Approval } from "./approvals";

const CONSEQUENCE: Record<string, string> = {
  comment:
    "PUBLISH a comment. Everybody will be able to read it",
  propose_change:
    "OPEN a public proposal with its changes",
};

/** Control characters could hide or imitate text */
export function visible(text: string): string {
  return text.replace(
    /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu,
    (c) => {
      if (c === "\n") return c;
      const code = c.codePointAt(0)!.toString(16);
      return `<U+${code.padStart(4, "0")}>`;
    },
  );
}

export function describe(approval: Approval): string {
  const input = JSON.parse(approval.input) as object;
  const what =
    CONSEQUENCE[approval.tool] ??
    `use the tool ${approval.tool}`;
  const fields = Object.entries(input).map(
    ([name, value]) => {
      const text =
        typeof value === "string"
          ? value
          : JSON.stringify(value);
      // Every line has a mark, so none can pretend to be ours
      const lines = visible(text).replace(/^/gm, "  | ");
      return `${name}:\n${lines}`;
    },
  );
  return [
    `Caretaker wants to ${what}`,
    `Reason for asking: ${approval.reason}`,
    ...fields,
  ].join("\n");
}
