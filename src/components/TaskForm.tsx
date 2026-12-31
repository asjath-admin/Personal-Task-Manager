import { useState } from "react";
import { Link } from "react-router-dom";
import type { TaskInput, Priority, Status } from "../types/task";
import { Field } from "./Common";
export function validateTask(task: TaskInput) {
  const errors: Record<string, string> = {};
  if (task.title.trim().length < 3)
    errors.title = "Enter at least 3 characters.";
  if (task.title.trim().length > 80)
    errors.title = "Use 80 characters or fewer.";
  if (task.description.trim().length < 10)
    errors.description = "Enter at least 10 characters.";
  if (task.description.length > 500)
    errors.description = "Use 500 characters or fewer.";
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) ||
    Number.isNaN(Date.parse(task.dueDate))
  )
    errors.dueDate = "Choose a valid due date.";
  if (!["Low", "Medium", "High"].includes(task.priority))
    errors.priority = "Choose a priority.";
  if (!["Pending", "In progress", "Completed"].includes(task.status))
    errors.status = "Choose a status.";
  return errors;
}
export function TaskForm({
  initial,
  onSave,
}: {
  initial?: TaskInput;
  onSave: (task: TaskInput) => void;
}) {
  const [task, setTask] = useState<TaskInput>(
    initial ?? {
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
      status: "Pending",
    },
  );
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [failure, setFailure] = useState("");
  const errors = validateTask(task);
  const props = (key: keyof TaskInput) => ({
    id: key,
    value: task[key],
    onBlur: () => setTouched((s) => ({ ...s, [key]: true })),
    "aria-invalid": Boolean(touched[key] && errors[key]),
    "aria-describedby":
      touched[key] && errors[key] ? `${key}-error` : undefined,
  });
  return (
    <form
      className="panel form"
      onSubmit={(e) => {
        e.preventDefault();
        if (Object.keys(errors).length) return;
        try {
          onSave({
            ...task,
            title: task.title.trim(),
            description: task.description.trim(),
          });
        } catch (e) {
          setFailure(
            e instanceof Error ? e.message : "Could not save the task.",
          );
        }
      }}
    >
      <p>All fields are required. Changes reset when you refresh the page.</p>
      <Field
        label="Title"
        id="title"
        error={touched.title ? errors.title : undefined}
      >
        <input
          {...props("title")}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
          maxLength={80}
        />
      </Field>
      <Field
        label="Description"
        id="description"
        error={touched.description ? errors.description : undefined}
      >
        <textarea
          {...props("description")}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
          maxLength={500}
          rows={4}
        />
      </Field>
      <Field
        label="Due date"
        id="dueDate"
        error={touched.dueDate ? errors.dueDate : undefined}
      >
        <input
          {...props("dueDate")}
          type="date"
          onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
        />
      </Field>
      <Field label="Priority" id="priority">
        <select
          {...props("priority")}
          onChange={(e) =>
            setTask({ ...task, priority: e.target.value as Priority })
          }
        >
          {["Low", "Medium", "High"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </Field>
      <Field label="Status" id="status">
        <select
          {...props("status")}
          onChange={(e) =>
            setTask({ ...task, status: e.target.value as Status })
          }
        >
          {["Pending", "In progress", "Completed"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </Field>
      {failure && <p role="alert">{failure}</p>}
      <div className="actions">
        <button disabled={Object.keys(errors).length > 0}>Save task</button>
        <Link to="/tasks">Cancel</Link>
      </div>
    </form>
  );
}
