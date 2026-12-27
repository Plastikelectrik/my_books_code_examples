await Bun.write(
  "report.txt",
  "The same line again\n".repeat(5000),
);

const source = Bun.file("report.txt");
const zipped = source
  .stream()
  .pipeThrough(new CompressionStream("gzip"));

await Bun.write("report.txt.gz", new Response(zipped));

const result = Bun.file("report.txt.gz");
console.log("before:", source.size, "bytes");
console.log(
  "smaller than 1%:",
  result.size < source.size / 100,
);

const restored = result
  .stream()
  .pipeThrough(new DecompressionStream("gzip"));
const text = await new Response(restored).text();
console.log("identical:", text === (await source.text()));
