const tasks = [
  { id: 1, title: "Pay rent", done: true },
  { id: 2, title: "Call Leo", done: false },
];

console.table(tasks);
console.log(
  Bun.inspect({ a: { b: { c: 1 } } }, { depth: 1 }),
);

console.assert(
  tasks.length === 3,
  "expected three tasks",
);

const label = "load";
console.count(label);
console.count(label);
