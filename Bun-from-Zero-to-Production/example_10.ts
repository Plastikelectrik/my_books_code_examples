interface Task {
  id: number;
  title: string;
  done: boolean;
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null)
    return false;
  const v = value as Record<string, unknown>;
  return (
    Number.isInteger(v.id) &&
    typeof v.title === "string" &&
    typeof v.done === "boolean"
  );
}

const samples: unknown[] = [
  { id: 1, title: "Good", done: false },
  { id: "2", title: "Bad id", done: false },
  null,
];

for (const sample of samples) {
  console.log(isTask(sample), JSON.stringify(sample));
}
