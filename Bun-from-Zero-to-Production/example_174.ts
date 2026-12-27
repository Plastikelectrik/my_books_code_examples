const isBun = typeof Bun !== "undefined";
console.log({
  isBun,
  hasVersion: "bun" in process.versions,
});

const [major] = process.version.slice(1).split(".");
console.log(
  "behaves like Node.js 20 or later:",
  Number(major) >= 20,
);
