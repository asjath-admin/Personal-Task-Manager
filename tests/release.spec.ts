import { test, expect } from "@playwright/test";
const login = async (page: import("@playwright/test").Page) => {
  await page.goto("./#/login");
  await page.getByLabel("Email", { exact: true }).fill("student@example.com");
  await page.getByLabel("Password", { exact: true }).fill("demo123");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Your overview" }),
  ).toBeVisible();
};
test("search, combined filters and sorting use the actual task data", async ({
  page,
}) => {
  await login(page);
  await page.goto("./#/tasks");
  await page.getByLabel("Search tasks").fill("React");
  await expect(page.getByRole("status")).toHaveText("1 tasks shown");
  await expect(
    page.getByRole("link", { name: "Practise React forms", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Search tasks").fill("");
  await page.getByLabel("Filter by status").selectOption("Completed");
  await page.getByLabel("Filter by priority").selectOption("Low");
  await expect(page.getByRole("status")).toHaveText("4 tasks shown");
  await page.getByLabel("Sort by").selectOption("title");
  const titles = await page.locator(".task-card h2").allTextContents();
  expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  await page.getByLabel("Filter by priority").selectOption("High");
  await expect(
    page.getByRole("heading", { name: "No tasks found" }),
  ).toBeVisible();
});
test("refresh keeps demo login, resets task changes and recovers from missing IDs", async ({
  page,
}) => {
  await login(page);
  await page.goto("./#/tasks/1");
  await page.getByRole("button", { name: "Mark completed" }).click();
  await expect(page.getByText("Completed", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Pending", { exact: true })).toBeVisible();
  await page.goto("./#/tasks/unknown-id");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Go to dashboard" }).click();
  await expect(
    page.getByRole("heading", { name: "Your overview" }),
  ).toBeVisible();
});
test("skip navigation does not change routes and cancellation restores keyboard focus", async ({
  page,
}) => {
  await login(page);
  const skip = page.getByRole("link", { name: "Skip to content" });
  await skip.focus();
  await skip.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await expect(
    page.getByRole("heading", { name: "Your overview" }),
  ).toBeVisible();
  await page.goto("./#/tasks/1");
  const remove = page.getByRole("button", { name: "Delete task", exact: true });
  await remove.click();
  await expect(
    page.getByRole("button", { name: "Confirm delete" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Keep task" }).click();
  await expect(remove).toBeFocused();
  await expect(
    page.getByRole("heading", { name: "Plan the study week" }),
  ).toBeVisible();
});
