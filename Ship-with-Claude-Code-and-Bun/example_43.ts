// A simplification of how a rule with * is compared
function matches(rule: string, command: string): boolean {
  const pattern = rule
    .split("*")
    .map((part) =>
      part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"),
    )
    .join(".*");
  return new RegExp(`^${pattern}$`).test(command);
}

const rule = "git push --force *";
for (const command of [
  "git push --force origin main",
  "git push -f origin main",
  "git push origin main --force",
  "sh -c 'git push --force origin main'",
]) {
  const verdict = matches(rule, command)
    ? "blocked"
    : "passes";
  console.log(verdict.padEnd(8), command);
}
