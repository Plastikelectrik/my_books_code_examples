import { parseNewTask } from "./validate";

console.log(parseNewTask({ title: "  Pay rent  " }));
console.log(
  parseNewTask({ title: "", priority: "urgent" }),
);
console.log(parseNewTask([1, 2]));
