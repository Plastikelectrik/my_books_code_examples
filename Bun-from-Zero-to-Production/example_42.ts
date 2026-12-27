const SIGNATURES = [
  { type: "image/png", bytes: [0x89, 0x50, 0x4e, 0x47] },
  { type: "image/jpeg", bytes: [0xff, 0xd8, 0xff] },
  {
    type: "application/pdf",
    bytes: [0x25, 0x50, 0x44, 0x46],
  },
];

async function detectType(file: Blob) {
  const head = await file.slice(0, 8).bytes();
  const match = SIGNATURES.find((s) =>
    s.bytes.every((byte, i) => head[i] === byte),
  );
  return match?.type ?? "unknown";
}

// A PDF header disguised as a picture
await Bun.write("photo.png", "%PDF-1.7 fake content");
const file = Bun.file("photo.png");
console.log("by name:   ", file.type);
console.log("by content:", await detectType(file));
