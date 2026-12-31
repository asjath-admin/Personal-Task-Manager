import { Icon } from "./Icon";
import type { ReactNode } from "react";
import type { Task } from "../types/task";
import { Link } from "react-router-dom";
export function PageHeader({
  title,
  children,
  level = 1,
}: {
  title: string;
  children?: ReactNode;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <header className="page-header">
      <Heading>{title}</Heading>
      {children}
    </header>
  );
}
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span
      className="badge"
      data-tone={
        typeof children === "string"
          ? children.toLowerCase().replaceAll(" ", "-")
          : undefined
      }
    >
      {children}
    </span>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="empty">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
export function TaskCard({ task }: { task: Task }) {
  return (
    <article className="task-card" data-priority={task.priority.toLowerCase()}>
      <div className="task-meta">
        <Badge>{task.status}</Badge>
        <span className="priority">
          <span className="priority-dot" />
          {task.priority} priority
        </span>
      </div>
      <h2>
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
      </h2>
      <p>{task.description}</p>
      <footer>
        <span className="due">
          <Icon name="calendar" />
          <time dateTime={task.dueDate}>
            {new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(task.dueDate))}
          </time>
        </span>
        <Link to={`/tasks/${task.id}/edit`}>
          Edit task <Icon name="arrow" />
        </Link>
      </footer>
    </article>
  );
}
