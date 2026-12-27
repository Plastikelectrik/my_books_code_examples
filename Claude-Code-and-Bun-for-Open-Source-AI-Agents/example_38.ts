import { openMemory } from "./caretaker/src/memory/store";

const memory = openMemory(":memory:");
const ISSUES: [string, string][] = [
  [
    "Crash when config.toml is empty",
    "TypeError in parseConfig",
  ],
  [
    "Export to CSV loses accents",
    "é becomes Ã© in Excel",
  ],
  ["Login is very slow", "20 seconds since version 3.2"],
  ["Dark mode for the settings page", "it would be nice"],
  [
    "Program closes when saving",
    "no message, on Windows 11",
  ],
  [
    "Cannot install behind a proxy",
    "ETIMEDOUT during setup",
  ],
];
for (const [i, [title, text]] of ISSUES.entries()) {
  const source = `#${i + 1}`;
  memory.save({ kind: "issue", source, title, text }, 0);
}

// What new reports say, and the old one that they repeat
const CASES: [string, string][] = [
  ["parseConfig TypeError with an empty file", "#1"],
  ["accents are broken in the exported CSV", "#2"],
  ["crashes on save in Windows", "#5"],
  ["signing in takes forever", "#3"],
  ["install fails: ETIMEDOUT", "#6"],
  ["night theme in settings", "#4"],
];

for (const k of [1, 3]) {
  const hits = CASES.filter(([text, right]) =>
    memory
      .search("issue", text, k)
      .some((e) => e.source === right),
  );
  console.log(
    `recall at ${k}: ${hits.length} of ${CASES.length}`,
  );
}
for (const [text, right] of CASES) {
  const [first] = memory.search("issue", text, 1);
  if (first?.source !== right) {
    console.log(
      `missed: "${text}" -> ${first?.source ?? "none"}`,
    );
  }
}
