import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { TaskForm, validateTask } from "../components/TaskForm";
import { TaskCard } from "../components/Common";
import { fetchTasks } from "../services/tasks";
import { useTasks } from "../store/tasks";
import { useAuth } from "../store/auth";
import type { Task } from "../types/task";
const task: Task = {
  id: "1",
  title: "Read notes",
  description: "Read the React lecture notes",
  dueDate: "2027-01-05",
  priority: "Medium",
  status: "Pending",
};
afterEach(() => {
  vi.unstubAllGlobals();
  useTasks.setState({ tasks: [], loading: false, loaded: false, error: "" });
  useAuth.getState().logout();
});
describe("Task validation", () => {
  it("rejects a short title", () =>
    expect(validateTask({ ...task, title: "a" }).title).toBeTruthy());
  it("rejects an empty description", () =>
    expect(
      validateTask({ ...task, description: "" }).description,
    ).toBeTruthy());
  it("requires a date", () =>
    expect(validateTask({ ...task, dueDate: "" }).dueDate).toBeTruthy());
  it("accepts valid input", () => expect(validateTask(task)).toEqual({}));
});
it("disables invalid forms and shows a field error on blur", () => {
  render(
    <MemoryRouter>
      <TaskForm onSave={vi.fn()} />
    </MemoryRouter>,
  );
  expect(screen.getByRole("button", { name: "Save task" })).toBeDisabled();
  fireEvent.blur(screen.getByLabelText("Title"));
  expect(screen.getByText("Enter at least 3 characters.")).toBeInTheDocument();
});
it("prefills edit fields and saves valid values", () => {
  const save = vi.fn();
  render(
    <MemoryRouter>
      <TaskForm initial={task} onSave={save} />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText("Title")).toHaveValue(task.title);
  fireEvent.click(screen.getByRole("button", { name: "Save task" }));
  expect(save).toHaveBeenCalledWith(
    expect.objectContaining({ title: task.title }),
  );
});
it("renders a task link and status", () => {
  render(
    <MemoryRouter>
      <TaskCard task={task} />
    </MemoryRouter>,
  );
  expect(screen.getByRole("link", { name: task.title })).toHaveAttribute(
    "href",
    "/tasks/1",
  );
  expect(screen.getByText("Pending")).toBeInTheDocument();
});
it("loads JSON through the service", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => [task] }),
  );
  expect(await fetchTasks()).toEqual([task]);
});
it("rejects an unsuccessful response", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  await expect(fetchTasks()).rejects.toThrow("could not be loaded");
});
it("rejects malformed records", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 1 }] }),
  );
  await expect(fetchTasks()).rejects.toThrow("invalid");
});
it("adds, updates and removes a task", () => {
  const store = useTasks.getState();
  const id = store.add(task);
  expect(useTasks.getState().tasks).toHaveLength(1);
  store.update(id, { ...task, status: "Completed" });
  expect(useTasks.getState().tasks[0].status).toBe("Completed");
  store.remove(id);
  expect(useTasks.getState().tasks).toEqual([]);
});
it("stores a recoverable error and retries loading", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockRejectedValueOnce(new Error("Offline"))
      .mockResolvedValueOnce({ ok: true, json: async () => [task] }),
  );
  await useTasks.getState().load();
  expect(useTasks.getState().error).toBe("Offline");
  await useTasks.getState().load();
  expect(useTasks.getState().loaded).toBe(true);
});
it("creates a demo token and clears it on logout", () => {
  useAuth.getState().login();
  expect(useAuth.getState().token).toMatch(/^demo-/);
  useAuth.getState().logout();
  expect(useAuth.getState().token).toBeNull();
});

it("rejects impossible calendar dates", () => {
  expect(validateTask({ ...task, dueDate: "2027-02-30" }).dueDate).toBeTruthy();
  expect(validateTask({ ...task, dueDate: "2027-02-29" }).dueDate).toBeTruthy();
  expect(validateTask({ ...task, dueDate: "2028-02-29" })).toEqual({});
});
it("rejects server records with invalid dates", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValue({
        ok: true,
        json: async () => [{ ...task, dueDate: "invalid" }],
      }),
  );
  await expect(fetchTasks()).rejects.toThrow("invalid");
});
