import {
  useEffect,
  useState,
  type FormEvent,
} from "react";
import { createRoot } from "react-dom/client";
import type { Task } from "./shared";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/tasks");
    if (res.ok) setTasks(await res.json());
    else setError("Could not load the tasks");
  }

  useEffect(() => void load(), []);

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const title = new FormData(form).get("title");
    const res = await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title }),
    });
    if (!res.ok)
      return setError((await res.json()).error);
    form.reset();
    setError("");
    await load();
  }

  return (
    <main>
      <h1>TaskForge</h1>
      <form onSubmit={add}>
        <label htmlFor="title">New task</label>
        <input
          id="title"
          name="title"
          maxLength={120}
          required
        />
        <button>Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className={task.done ? "task done" : "task"}
          >
            <span>{task.title}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <App />,
);
