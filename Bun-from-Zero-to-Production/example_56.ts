function runWorker(from: number, to: number) {
  return new Promise<number>((resolve, reject) => {
    const url = new URL(
      "./prime-worker.ts",
      import.meta.url,
    );
    const worker = new Worker(url);
    worker.onmessage = (event) => {
      resolve(event.data);
      worker.terminate();
    };
    worker.onerror = (event) =>
      reject(new Error(event.message));
    worker.postMessage({ from, to });
  });
}

const LIMIT = 400_000;
const PARTS = 4;
const size = LIMIT / PARTS;

const counts = await Promise.all(
  Array.from({ length: PARTS }, (_, i) =>
    runWorker(i * size, (i + 1) * size),
  ),
);

console.log(counts);
console.log(
  "total:",
  counts.reduce((a, b) => a + b),
);
