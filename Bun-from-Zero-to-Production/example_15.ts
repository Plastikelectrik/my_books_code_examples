console.log(import.meta.file);
console.log(import.meta.main);

// Always relative to this module
const path = new URL("./counter.ts", import.meta.url)
  .pathname;
console.log(path.split("/").at(-1));
console.log(await Bun.file(path).exists());
