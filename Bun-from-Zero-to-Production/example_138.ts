async function loadProject(id: number) {
  try {
    return await Bun.file(`${id}.json`).json();
  } catch (cause) {
    throw new Error(`Could not load project ${id}`, {
      cause,
    });
  }
}

function explain(error: unknown): string {
  const lines: string[] = [];
  let current: unknown = error;
  while (current instanceof Error) {
    lines.push(current.message);
    current = current.cause;
  }
  return lines.join("\n  because: ");
}

try {
  await loadProject(12);
} catch (error) {
  console.log(explain(error));
}
