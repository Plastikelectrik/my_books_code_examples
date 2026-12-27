interface Task {
  id: number;
  title: string;
  done: boolean;
}

const file = Bun.file("tasks.json");

async function load(): Promise<Task[]> {
  return (await file.exists()) ? await file.json() : [];
}

async function save(tasks: Task[]) {
  await Bun.write(file, JSON.stringify(tasks, null, 2));
}

const [command = "list", ...words] = Bun.argv.slice(2);
const tasks = await load();

switch (command) {
  case "add": {
    const title = words.join(" ").trim();
    if (!title) {
      console.error("Usage: add <title>");
      process.exit(1);
    }
    const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
    tasks.push({ id, title, done: false });
    await save(tasks);
    console.log(`Added #${id}: ${title}`);
    break;
  }
  case "done": {
    const task = tasks.find(
      (t) => t.id === Number(words[0]),
    );
    if (!task) {
      console.error(`No task with id ${words[0]}`);
      process.exit(1);
    }
    task.done = true;
    await save(tasks);
    console.log(`Completed #${task.id}`);
    break;
  }
  case "list":
    for (const t of tasks) {
      console.log(
        `${t.done ? "[x]" : "[ ]"} ${t.id} ${t.title}`,
      );
    }
    break;
  default:
    console.error(`Unknown command: ${command}`);
    process.exit(1);
}
