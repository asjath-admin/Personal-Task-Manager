import type { CSSProperties } from "react";
import { Icon } from "../components/Icon";
import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";
import {
  Badge,
  EmptyState,
  Field,
  PageHeader,
  TaskCard,
} from "../components/Common";
import { TaskForm } from "../components/TaskForm";
export function Login() {
  const token = useAuth((s) => s.token);
  const login = useAuth((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  if (token) return <Navigate to="/" replace />;
  return (
    <main className="login">
      <section className="login-intro">
        <span className="brand">
          <span className="brand-mark">
            <Icon name="leaf" />
          </span>
          Personal Task Manager
        </span>
        <h1>
          A little structure.
          <br />
          More room to focus.
        </h1>
        <p>Keep your tasks, priorities and next steps in one place.</p>
        <div className="login-art" aria-hidden="true">
          <div className="art-orbit" />
          <div className="art-card">
            <Icon name="check" />
            <span>Space to focus.</span>
            <div className="art-lines" />
          </div>
          <div className="art-leaf">
            <Icon name="leaf" />
          </div>
        </div>
        <span className="login-foot">Less scattered. More intentional.</span>
      </section>
      <form
        className="panel form"
        onSubmit={(e) => {
          e.preventDefault();
          if (email !== "student@example.com" || password !== "demo123") {
            setError("Use the demo email and password shown below.");
            return;
          }
          login();
        }}
      >
        <h2>Welcome back</h2>
        <p>This is a simulated login. Do not enter a real password.</p>
        <Field label="Email" id="email">
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
        </Field>
        <Field label="Password" id="password">
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </Field>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button>Log in</button>
        <p className="demo">
          Demo email: student@example.com
          <br />
          Demo password: demo123
        </p>
      </form>
    </main>
  );
}
export function Dashboard() {
  const tasks = useTasks((s) => s.tasks);
  const completed = tasks.filter((task) => task.status === "Completed").length;
  const completion = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;
  const upcoming = [...tasks]
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);
  return (
    <>
      <div className="overview-heading">
        <span className="eyebrow">A LITTLE CLARITY FOR YOUR DAY</span>
        <PageHeader title="Your overview">
          <Link className="button" to="/tasks/new">
            <Icon name="plus" /> Add task
          </Link>
        </PageHeader>
      </div>
      <section className="focus-banner" aria-label="Task progress">
        <div>
          <span className="hero-label">ROOM TO FOCUS</span>
          <h2>
            Small steps.
            <br />
            <em>Meaningful progress.</em>
          </h2>
          <p>One place for your plans. One next step at a time.</p>
          <Link to="/tasks">
            Find your next task <Icon name="arrow" />
          </Link>
        </div>
        <div className="completion">
          <div
            className="progress-ring"
            style={{ "--progress": `${completion}%` } as CSSProperties}
          >
            <div>
              <strong>
                {completion}
                <small>%</small>
              </strong>
              <span>complete</span>
            </div>
          </div>
          <p>
            {completed} of {tasks.length} tasks completed
          </p>
        </div>
      </section>
      <section className="stats" aria-label="Task totals">
        {[
          ["All tasks", tasks.length],
          ["Pending", tasks.filter((t) => t.status === "Pending").length],
          [
            "In progress",
            tasks.filter((t) => t.status === "In progress").length,
          ],
          ["Completed", tasks.filter((t) => t.status === "Completed").length],
        ].map(([label, count]) => (
          <article key={label}>
            <div className="stat-top">
              <span>{label}</span>
              <Icon
                name={
                  label === "Completed"
                    ? "check"
                    : label === "All tasks"
                      ? "grid"
                      : label === "Pending"
                        ? "calendar"
                        : "tasks"
                }
              />
            </div>
            <strong>{String(count).padStart(2, "0")}</strong>
            <span className="stat-note">
              {label === "All tasks"
                ? "Everything in your workspace"
                : label === "Completed"
                  ? "A little more done"
                  : label === "Pending"
                    ? "Ready when you are"
                    : "Keep the momentum"}
            </span>
          </article>
        ))}
      </section>
      <PageHeader title="Next up" level={2}>
        <Link to="/tasks">
          View all tasks <Icon name="arrow" />
        </Link>
      </PageHeader>
      {upcoming.length ? (
        <div className="grid">
          {upcoming.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
        </div>
      ) : (
        <EmptyState title="Nothing waiting">
          <Link to="/tasks/new">Add a task</Link>
        </EmptyState>
      )}
    </>
  );
}
export function TaskList() {
  const tasks = useTasks((s) => s.tasks);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [sort, setSort] = useState("date");
  const results = tasks
    .filter(
      (t) =>
        t.title.toLowerCase().includes(query.toLowerCase()) &&
        (status === "All" || t.status === status) &&
        (priority === "All" || t.priority === priority),
    )
    .sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : a.dueDate.localeCompare(b.dueDate),
    );
  return (
    <>
      <PageHeader title="All tasks">
        <Link className="button" to="/tasks/new">
          <Icon name="plus" /> Add task
        </Link>
      </PageHeader>
      <div className="filters panel">
        <Field label="Search tasks" id="search">
          <input
            id="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search by title"
          />
        </Field>
        <Field label="Filter by status" id="filter-status">
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {["All", "Pending", "In progress", "Completed"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field label="Filter by priority" id="filter-priority">
          <select
            id="filter-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            {["All", "Low", "Medium", "High"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field label="Sort by" id="sort">
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="date">Due date</option>
            <option value="title">Title</option>
          </select>
        </Field>
      </div>
      <p role="status">{results.length} tasks shown</p>
      {results.length ? (
        <div className="grid">
          {results.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
        </div>
      ) : (
        <EmptyState title="No tasks found">
          <p>Try another search or add a task.</p>
          <Link to="/tasks/new">Add task</Link>
        </EmptyState>
      )}
    </>
  );
}
export function TaskEditor({ edit = false }: { edit?: boolean }) {
  const { id } = useParams();
  const store = useTasks();
  const navigate = useNavigate();
  const task = store.tasks.find((t) => t.id === id);
  if (edit && !task) return <Missing />;
  return (
    <>
      <PageHeader title={edit ? "Edit task" : "Add task"} />
      <div className="editor-layout">
        <TaskForm
          key={id ?? "new"}
          initial={edit ? task : undefined}
          onSave={(input) => {
            if (edit && id) {
              store.update(id, input);
              navigate(`/tasks/${id}`);
            } else {
              const newId = store.add(input);
              navigate(`/tasks/${newId}`);
            }
          }}
        />
        <aside className="editor-aside">
          <span className="aside-icon">
            <Icon name="leaf" />
          </span>
          <h2>
            Give your plans
            <br />
            <em>a little direction.</em>
          </h2>
          <p>
            A clear title helps you find the task later. Add the details you
            need, choose a date, and set a priority.
          </p>
          <div className="aside-tip">
            <Icon name="check" />
            <span>
              You can edit the details or mark the task completed at any time.
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
export function TaskDetails() {
  const { id } = useParams();
  const { tasks, remove, update } = useTasks();
  const task = tasks.find((t) => t.id === id);
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  if (!task) return <Missing />;
  return (
    <>
      <PageHeader title={task.title}>
        <Link to="/tasks">Back to tasks</Link>
      </PageHeader>
      <article className="panel details">
        <div className="actions">
          <Badge>{task.status}</Badge>
          <Badge>{task.priority} priority</Badge>
        </div>
        <p>{task.description}</p>
        <p>
          Due <time dateTime={task.dueDate}>{task.dueDate}</time>
        </p>
        <div className="actions">
          <Link className="button" to={`/tasks/${task.id}/edit`}>
            Edit task
          </Link>
          {task.status !== "Completed" && (
            <button
              onClick={() => {
                try {
                  update(task.id, { ...task, status: "Completed" });
                } catch (e) {
                  setError(String(e));
                }
              }}
            >
              Mark completed
            </button>
          )}
          <button className="secondary" onClick={() => setConfirm(true)}>
            Delete task
          </button>
        </div>
        {confirm && (
          <section
            className="confirmation"
            role="alertdialog"
            aria-label="Delete task confirmation"
            aria-describedby="delete-description"
          >
            <p id="delete-description">
              Delete this task? This cannot be undone.
            </p>
            <div className="actions">
              <button
                autoFocus
                onClick={() => {
                  try {
                    remove(task.id);
                    navigate("/tasks");
                  } catch (e) {
                    setError(String(e));
                  }
                }}
              >
                Confirm delete
              </button>
              <button className="secondary" onClick={() => setConfirm(false)}>
                Keep task
              </button>
            </div>
          </section>
        )}
        {error && <p role="alert">{error}</p>}
      </article>
    </>
  );
}
export function Missing() {
  return (
    <>
      <PageHeader title="Page not found" />
      <EmptyState title="We could not find that page or task.">
        <Link to="/">Go to dashboard</Link>
      </EmptyState>
    </>
  );
}
