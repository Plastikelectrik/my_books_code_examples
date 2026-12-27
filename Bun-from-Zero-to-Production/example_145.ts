interface Task {
  id: number;
  parent: number | null;
}

// The newest tasks come first, as in most applications
const tasks: Task[] = Array.from(
  { length: 3000 },
  (_, i) => ({
    id: i,
    parent: i === 0 ? null : Math.floor(i / 2),
  }),
).reverse();

function measure<T>(work: () => T) {
  const start = performance.now();
  const result = work();
  return { result, ms: performance.now() - start };
}

function depthWith(
  find: (id: number) => Task | undefined,
) {
  return Math.max(
    ...tasks.map((task) => {
      let level = 0;
      let current: Task | undefined = task;
      while (current && current.parent !== null) {
        current = find(current.parent);
        level++;
      }
      return level;
    }),
  );
}

const slow = measure(() =>
  depthWith((id) => tasks.find((t) => t.id === id)),
);
const fast = measure(() => {
  const byId = new Map(tasks.map((t) => [t.id, t]));
  return depthWith((id) => byId.get(id));
});

console.log("same result:", slow.result === fast.result);
console.log(
  "at least 10x faster:",
  slow.ms / fast.ms > 10,
);
