async function readConfig(path: string) {
  try {
    return await Bun.file(path).json();
  } catch (error) {
    if (
      (error as NodeJS.ErrnoException).code === "ENOENT"
    ) {
      return { theme: "light" }; // sensible default
    }
    throw new Error(`Cannot read ${path}`, {
      cause: error,
    });
  }
}

console.log(await readConfig("missing.json"));

await Bun.write("broken.json", "{ not json");
try {
  await readConfig("broken.json");
} catch (error) {
  const e = error as Error;
  console.log(e.message, "|", (e.cause as Error).name);
}
