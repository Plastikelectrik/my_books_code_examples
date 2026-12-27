await Bun.write(
  "out/data.json",
  JSON.stringify({ ok: true }),
);
await Bun.write(
  "out/bytes.bin",
  new Uint8Array([72, 105]),
);

// Copy a file: the source is a reference, not its content
await Bun.write(
  "out/copy.json",
  Bun.file("out/data.json"),
);

// Save a response from the network (or any Response)
const response = new Response("from a response");
const written = await Bun.write(
  "out/response.txt",
  response,
);

console.log(written, "bytes written");
console.log(await Bun.file("out/copy.json").json());
console.log(await Bun.file("out/bytes.bin").text());
