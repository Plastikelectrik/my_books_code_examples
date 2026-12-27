class WorkerPool<In, Out> {
  #idle: Worker[] = [];
  #waiting: ((worker: Worker) => void)[] = [];
  #all: Worker[];

  constructor(file: string, size: number) {
    const url = new URL(file, import.meta.url);
    this.#all = Array.from(
      { length: size },
      () => new Worker(url),
    );
    this.#idle = [...this.#all];
  }

  async run(input: In): Promise<Out> {
    const worker = await this.#take();
    try {
      return await new Promise<Out>((resolve, reject) => {
        worker.onmessage = (e) => resolve(e.data);
        worker.onerror = (e) =>
          reject(new Error(e.message));
        worker.postMessage(input);
      });
    } finally {
      this.#release(worker);
    }
  }

  #take(): Promise<Worker> | Worker {
    const free = this.#idle.pop();
    if (free) return free;
    return new Promise((resolve) =>
      this.#waiting.push(resolve),
    );
  }

  #release(worker: Worker) {
    const next = this.#waiting.shift();
    if (next) next(worker);
    else this.#idle.push(worker);
  }

  close() {
    for (const worker of this.#all) worker.terminate();
  }
}

type Range = { from: number; to: number };
const pool = new WorkerPool<Range, number>(
  "./prime-worker.ts",
  2,
);

const ranges = Array.from({ length: 20 }, (_, i) => ({
  from: i * 5000,
  to: (i + 1) * 5000,
}));
const results = await Promise.all(
  ranges.map((r) => pool.run(r)),
);

console.log("jobs:", results.length);
console.log(
  "primes under 100,000:",
  results.reduce((a, b) => a + b),
);
pool.close();
