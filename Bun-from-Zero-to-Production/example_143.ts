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

function depth(task: Task): number {
  let level = 0;
  let current: Task | undefined = task;
  while (current && current.parent !== null) {
    const parentId: number = current.parent;
    current = tasks.find((t) => t.id === parentId);
    level++;
  }
  return level;
}

console.log("deepest:", Math.max(...tasks.map(depth)));
