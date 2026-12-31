import { create } from "zustand";
import { fetchTasks } from "../services/tasks";
import type { Task, TaskInput } from "../types/task";
interface Tasks {
  tasks: Task[];
  loading: boolean;
  loaded: boolean;
  error: string;
  load: () => Promise<void>;
  add: (task: TaskInput) => string;
  update: (id: string, task: TaskInput) => void;
  remove: (id: string) => void;
}
export const useTasks = create<Tasks>((set, get) => ({
  tasks: [],
  loading: false,
  loaded: false,
  error: "",
  load: async () => {
    if (get().loading || get().loaded) return;
    set({ loading: true, error: "" });
    try {
      set({ tasks: await fetchTasks(), loaded: true });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : "Unable to load tasks." });
    } finally {
      set({ loading: false });
    }
  },
  add: (task) => {
    const id = crypto.randomUUID();
    set((s) => ({ tasks: [...s.tasks, { ...task, id }] }));
    return id;
  },
  update: (id, task) => {
    if (!get().tasks.some((t) => t.id === id))
      throw new Error("This task no longer exists.");
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...task, id } : t)),
    }));
  },
  remove: (id) => {
    if (!get().tasks.some((t) => t.id === id))
      throw new Error("This task no longer exists.");
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
  },
}));
