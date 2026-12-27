import { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  LIMITS,
  type Project,
  type Task,
} from "../shared/types";
import { api, watchProject } from "./api";

type Submit = (value: string) => Promise<unknown>;

/** A form with a single field that empties itself */
function QuickAdd(props: {
  label: string;
  type?: string;
  max: number;
  onAdd: Submit;
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        try {
          await props.onAdd(value);
          setValue("");
          setError("");
        } catch (e) {
          setError((e as Error).message);
        }
      }}
    >
      <label>
        {props.label}
        <input
          type={props.type ?? "text"}
          maxLength={props.max}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />
      </label>
      <button>Add</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState("");

  async function submit(
    form: HTMLFormElement,
    isNew: boolean,
  ) {
    const body = Object.fromEntries(new FormData(form));
    try {
      if (isNew) await api("POST", "/register", body);
      await api("POST", "/login", body);
      onDone();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const { submitter } =
          event.nativeEvent as SubmitEvent;
        const isNew = submitter?.id === "register";
        void submit(event.currentTarget, isNew);
      }}
    >
      <h1>TaskForge</h1>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Password (at least {LIMITS.passwordMin}{" "}
        characters)
        <input
          name="password"
          type="password"
          minLength={LIMITS.passwordMin}
          maxLength={LIMITS.passwordMax}
          required
        />
      </label>
      <button>Log in</button>
      <button id="register">Create account</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

function Board({ project }: { project: Project }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const path = `/projects/${project.id}`;

  const load = useCallback(() => {
    api<Task[]>("GET", `${path}/tasks`).then(
      setTasks,
      () => {},
    );
  }, [path]);

  useEffect(
    () => watchProject(project.id, load),
    [project, load],
  );

  return (
    <section>
      <h2>{project.name}</h2>
      <QuickAdd
        label="New task"
        max={LIMITS.title}
        onAdd={(title) =>
          api("POST", `${path}/tasks`, { title })
        }
      />
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() =>
                  api("PATCH", `/tasks/${task.id}`, {
                    done: !task.done,
                  }).catch(load)
                }
              />
              {task.title}
            </label>
            <button
              aria-label={`Delete ${task.title}`}
              onClick={() =>
                api("DELETE", `/tasks/${task.id}`).catch(
                  load,
                )
              }
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <QuickAdd
        label="Invite by email"
        type="email"
        max={200}
        onAdd={(email) =>
          api("POST", `${path}/members`, { email })
        }
      />
    </section>
  );
}

function App() {
  const [projects, setProjects] = useState<
    Project[] | null
  >();
  const [current, setCurrent] = useState<Project>();

  const load = useCallback(async () => {
    try {
      setProjects(
        await api<Project[]>("GET", "/projects"),
      );
    } catch {
      setProjects(null); // there is no session
    }
  }, []);
  useEffect(() => void load(), [load]);

  if (projects === undefined) return <p>Loading…</p>;
  if (projects === null) return <Login onDone={load} />;
  return (
    <>
      <nav>
        {projects.map((project) => (
          <button
            key={project.id}
            aria-pressed={project.id === current?.id}
            onClick={() => setCurrent(project)}
          >
            {project.name}
          </button>
        ))}
        <button
          onClick={async () => {
            await api("POST", "/logout");
            setCurrent(undefined);
            setProjects(null);
          }}
        >
          Log out
        </button>
      </nav>
      <QuickAdd
        label="New project"
        max={LIMITS.projectName}
        onAdd={async (name) => {
          const project = await api<Project>(
            "POST",
            "/projects",
            {
              name,
            },
          );
          await load();
          setCurrent(project);
        }}
      />
      {current && (
        <Board key={current.id} project={current} />
      )}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <App />,
);
