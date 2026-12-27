const log = Bun.file("app.log");
const writer = log.writer({ highWaterMark: 64 * 1024 });

for (let i = 1; i <= 1000; i++) {
  writer.write(`line ${i}\n`);
}

await writer.end(); // writes what is left and closes

const lines = (await log.text()).trimEnd().split("\n");
console.log(lines.length, lines[0], lines.at(-1));
