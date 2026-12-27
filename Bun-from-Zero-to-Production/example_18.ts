const PRIORITIES = ["low", "normal", "high"] as const;
type Priority = (typeof PRIORITIES)[number];

function isPriority(value: string): value is Priority {
  return (PRIORITIES as readonly string[]).includes(
    value,
  );
}

for (const input of ["high", "urgent"]) {
  console.log(
    input,
    isPriority(input) ? "is valid" : "is unknown",
  );
}
