import { mkdir } from "node:fs/promises";

// Sample files instead of real executables
await mkdir("release", { recursive: true });
await Bun.write(
  "release/taskforge-linux-x64",
  "binary one",
);
await Bun.write(
  "release/taskforge-windows-x64.exe",
  "binary 2",
);

const lines: string[] = [];
const names = new Bun.Glob("taskforge-*").scan("release");
for await (const name of names) {
  const hasher = new Bun.CryptoHasher("sha256");
  const file = Bun.file(`release/${name}`);
  for await (const chunk of file.stream())
    hasher.update(chunk);
  lines.push(`${hasher.digest("hex")}  ${name}`);
}

lines.sort((a, b) =>
  a.slice(66).localeCompare(b.slice(66)),
);
await Bun.write(
  "release/SHA256SUMS",
  lines.join("\n") + "\n",
);

for (const line of lines) {
  console.log(
    `${line.slice(0, 12)}...  ${line.slice(66)}`,
  );
}
