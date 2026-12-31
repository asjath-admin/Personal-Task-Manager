import { isValidDate } from "./date";
import type { Task } from "../types/task";
export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/tasks.json`);
  if (!response.ok)
    throw new Error("Tasks could not be loaded. Please try again.");
  const data: unknown = await response.json();
  if (
    !Array.isArray(data) ||
    !data.every(
      (t) =>
        typeof t === "object" &&
        t !== null &&
        typeof t.id === "string" &&
        typeof t.title === "string" &&
        typeof t.description === "string" &&
        typeof t.dueDate === "string" &&
        isValidDate(t.dueDate) &&
        ["Low", "Medium", "High"].includes(t.priority) &&
        ["Pending", "In progress", "Completed"].includes(t.status),
    )
  )
    throw new Error("The task data is invalid.");
  return data as Task[];
}
