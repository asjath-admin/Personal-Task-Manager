export type Status = "Pending" | "In progress" | "Completed";
export type Priority = "Low" | "Medium" | "High";
export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  status: Status;
}
export type TaskInput = Omit<Task, "id">;
