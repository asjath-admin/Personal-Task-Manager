import type { ReactNode } from "react";
import type { Task } from "../types/task";
import { Link } from "react-router-dom";
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {children}
    </header>
  );
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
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
    <article className="task-card">
      <div className="task-meta">
        <Badge>{task.status}</Badge>
        <span>{task.priority} priority</span>
      </div>
      <h2>
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
      </h2>
      <p>{task.description}</p>
      <footer>
        Due <time dateTime={task.dueDate}>{task.dueDate}</time>
        <Link to={`/tasks/${task.id}/edit`}>Edit task</Link>
      </footer>
    </article>
  );
}
