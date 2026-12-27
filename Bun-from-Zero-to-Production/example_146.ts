import { heapStats } from "bun:jsc";

const cache = new Map<number, Uint8Array>();

function handleRequest(id: number) {
  cache.set(id, new Uint8Array(1000)); // nobody deletes this
}

function liveArrays() {
  Bun.gc(true); // force a collection before counting
  return heapStats().objectTypeCounts.Uint8Array ?? 0;
}

for (let round = 1; round <= 3; round++) {
  for (let i = 0; i < 1000; i++)
    handleRequest(round * 1000 + i);
  console.log(
    `round ${round}: ${liveArrays()} arrays alive`,
  );
}

cache.clear();
console.log("after clearing:", liveArrays() < 1000);
