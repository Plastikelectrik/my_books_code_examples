async function sha256(file: Blob) {
  const hasher = new Bun.CryptoHasher("sha256");
  for await (const chunk of file.stream())
    hasher.update(chunk);
  return hasher.digest("hex");
}

await Bun.write("a.txt", "version one");
await Bun.write("b.txt", "version two");

console.log(
  (await sha256(Bun.file("a.txt"))).slice(0, 16),
);
console.log(
  (await sha256(Bun.file("b.txt"))).slice(0, 16),
);
console.log(typeof Bun.hash("quick, not secure"));
