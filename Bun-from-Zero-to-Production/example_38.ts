// Create a sample log with 50,000 lines
const sample = Array.from({ length: 50_000 }, (_, i) =>
  i % 100 === 0
    ? `ERROR request ${i}`
    : `INFO request ${i}`,
).join("\n");
await Bun.write("big.log", sample);

async function* readLines(path: string) {
  const decoder = new TextDecoder();
  let pending = "";
  for await (const chunk of Bun.file(path).stream()) {
    pending += decoder.decode(chunk, { stream: true });
    const lines = pending.split("\n");
    pending = lines.pop()!; // may be incomplete
    yield* lines;
  }
  pending += decoder.decode();
  if (pending) yield pending;
}

let total = 0;
let errors = 0;
for await (const line of readLines("big.log")) {
  total++;
  if (line.startsWith("ERROR")) errors++;
}
console.log({ total, errors });
