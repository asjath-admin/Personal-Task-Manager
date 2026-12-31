import type { CSSProperties } from "react";
import { Icon } from "../components/Icon";
import { useState, useRef } from "react";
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
            <Icon name="tasks" />
          </span>
          Personal Task Manager
        </span>
        <h1>
          Everything you need.
          <br />
          One clear workspace.
        </h1>
        <p>Plan your work, set priorities and keep track of what gets done.</p>
        <div className="login-art" aria-hidden="true">
          <div className="art-orbit" />
          <div className="art-card">
            <Icon name="check" />
            <span>Personal workspace</span>
            <div className="art-lines" />
          </div>
          <div className="art-leaf">
            <Icon name="check" />
          </div>
        </div>
        <span className="login-foot">
          Personal Task Manager · React & TypeScript
        </span>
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
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const active = tasks.filter((t) => t.status === "In progress").length;
  const percentage = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;
  const upcoming = [...tasks]
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);
  return (
    <>
      <PageHeader title="Your overview">
        <Link className="button" to="/tasks/new">
          <Icon name="plus" /> Add task
        </Link>
      </PageHeader>
      <p className="page-description">
        Your tasks, priorities and progress in one workspace.
      </p>
      <section className="stats" aria-label="Task totals">
        {[
          {
            label: "All tasks",
            count: tasks.length,
            icon: "tasks" as const,
            note: "In your workspace",
          },
          {
            label: "Pending",
            count: pending,
            icon: "calendar" as const,
            note: "Waiting to be started",
          },
          {
            label: "In progress",
            count: active,
            icon: "grid" as const,
            note: "Currently being worked on",
          },
          {
            label: "Completed",
            count: completed,
            icon: "check" as const,
            note: "Marked as finished",
          },
        ].map((item) => (
          <article key={item.label}>
            <div className="stat-top">
              <span>{item.label}</span>
              <span className="stat-icon">
                <Icon name={item.icon} />
              </span>
            </div>
            <strong>{item.count}</strong>
            <span className="stat-note">{item.note}</span>
          </article>
        ))}
      </section>
      <div className="dashboard-columns">
        <section className="upcoming-section">
          <PageHeader title="Next up" level={2}>
            <Link to="/tasks">
              View all tasks <Icon name="arrow" />
            </Link>
          </PageHeader>
          <p className="section-description">
            Unfinished tasks, ordered by due date.
          </p>
          {upcoming.length ? (
            <div className="upcoming-list">
              {upcoming.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          ) : (
            <EmptyState title="Nothing waiting">
              <Link to="/tasks/new">Add a task</Link>
            </EmptyState>
          )}
        </section>
        <aside className="progress-panel panel">
          <h2>Task progress</h2>
          <p>Completion across your workspace</p>
          <div className="progress-display">
            <div
              className="progress-ring"
              style={{ "--progress": `${percentage}%` } as CSSProperties}
            >
              <div>
                <strong>
                  {percentage}
                  <small>%</small>
                </strong>
                <span>Completed</span>
              </div>
            </div>
          </div>
          <div className="progress-caption">
            <strong>
              {completed} of {tasks.length} tasks
            </strong>
            <span>marked as completed</span>
          </div>
          <dl className="progress-legend">
            {[
              ["Pending", pending],
              ["In progress", active],
              ["Completed", completed],
            ].map(([label, count]) => (
              <div key={label}>
                <dt>
                  <span className="legend-dot" data-status={label} />
                  {label}
                </dt>
                <dd>{count}</dd>
              </div>
            ))}
          </dl>
          <Link className="progress-link" to="/tasks">
            Manage tasks <Icon name="arrow" />
          </Link>
        </aside>
      </div>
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
            <Icon name="tasks" />
          </span>
          <h2>Task details</h2>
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
  const deleteButton = useRef<HTMLButtonElement>(null);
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
          <button
            ref={deleteButton}
            className="secondary"
            onClick={() => setConfirm(true)}
          >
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
              <button
                className="secondary"
                onClick={() => {
                  setConfirm(false);
                  deleteButton.current?.focus();
                }}
              >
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
