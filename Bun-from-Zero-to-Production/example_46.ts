import { rm } from "node:fs/promises";

await rm("photos", { recursive: true, force: true });
await Bun.write("photos/beach.jpg", "sun and sand");
await Bun.write(
  "photos/copy/beach-2.jpg",
  "sun and sand",
);
await Bun.write("photos/city.jpg", "lights and cars");
await Bun.write("photos/same-size.jpg", "sun and rain");

async function findDuplicates(folder: string) {
  const paths = new Bun.Glob("**/*").scan(folder);
  const bySize = new Map<number, string[]>();

  for await (const path of paths) {
    const size = Bun.file(`${folder}/${path}`).size;
    const group = bySize.get(size) ?? [];
    bySize.set(size, [...group, path]);
  }

  const byHash = new Map<string, string[]>();
  for (const group of bySize.values()) {
    if (group.length < 2) continue; // unique size
    for (const path of group) {
      const file = Bun.file(`${folder}/${path}`);
      const hasher = new Bun.CryptoHasher("sha256");
      for await (const part of file.stream()) {
        hasher.update(part);
      }
      const key = hasher.digest("hex");
      byHash.set(key, [...(byHash.get(key) ?? []), path]);
    }
  }
  return [...byHash.values()].filter((g) => g.length > 1);
}

for (const group of await findDuplicates("photos")) {
  console.log("duplicates:", group.sort().join(", "));
}
