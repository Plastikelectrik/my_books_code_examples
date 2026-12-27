type UserId = number & { readonly __brand: "UserId" };
type TaskId = number & { readonly __brand: "TaskId" };

const userId = (value: number) => value as UserId;
const taskId = (value: number) => value as TaskId;

function assign(task: TaskId, user: UserId) {
  return `task ${task} -> user ${user}`;
}

console.log(assign(taskId(15), userId(3)));

// @ts-expect-error: the arguments are in the wrong order
assign(userId(3), taskId(15));
