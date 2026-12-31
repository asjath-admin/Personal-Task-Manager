import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const evidenceRoot = process.env.EVIDENCE_DIR ?? "evidence/graphite";
fs.mkdirSync(`${evidenceRoot}/screenshots`, { recursive: true });
fs.mkdirSync(`${evidenceRoot}/reports`, { recursive: true });
const shot = async (page, name) =>
  page.screenshot({
    path: `${evidenceRoot}/screenshots/${name}.png`,
    fullPage: true,
    animations: "disabled",
  });
async function login(page) {
  await page.goto("./#/login");
  await page.getByLabel("Email", { exact: true }).fill("student@example.com");
  await page.getByLabel("Password", { exact: true }).fill("demo123");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Your overview" }),
  ).toBeVisible();
}
test("login, protected routes, keyboard and responsive pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("./#/tasks");
  await expect(
    page.getByRole("heading", { name: "Welcome back" }),
  ).toBeVisible();
  await shot(page, "01-login-desktop");
  await page.getByLabel("Email", { exact: true }).fill("wrong@example.com");
  await page.getByLabel("Password", { exact: true }).fill("wrong123");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await shot(page, "02-login-error");
  await login(page);
  await shot(page, "03-dashboard-desktop");
  await page.keyboard.press("Tab");
  await shot(page, "04-keyboard-focus");
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./#/");
    await expect(
      page.getByRole("heading", { name: "Your overview" }),
    ).toBeVisible();
    await shot(page, `dashboard-${width}`);
    await page.goto("./#/tasks");
    await expect(
      page.getByRole("heading", { name: "All tasks" }),
    ).toBeVisible();
    await shot(page, `tasks-${width}`);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const result = await new AxeBuilder({ page }).analyze();
    fs.writeFileSync(
      `${evidenceRoot}/reports/axe-tasks-${width}.json`,
      JSON.stringify(result, null, 2),
    );
    expect(result.violations).toEqual([]);
  }
  await page.getByRole("button", { name: "Log out" }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome back" }),
  ).toBeVisible();
});
test("create, edit, complete, cancel deletion and delete", async ({ page }) => {
  await login(page);
  await page.getByRole("link", { name: "Add task", exact: true }).click();
  await shot(page, "05-add-empty");
  await page.getByLabel("Title", { exact: true }).fill("a");
  await page.getByLabel("Description", { exact: true }).focus();
  await expect(page.getByText("Enter at least 3 characters.")).toBeVisible();
  await shot(page, "06-validation");
  await page.getByLabel("Title", { exact: true }).fill("Browser test task");
  await page
    .getByLabel("Description", { exact: true })
    .fill("This task was created by the browser test.");
  await page.getByLabel("Due date", { exact: true }).fill("2027-01-06");
  await shot(page, "07-add-valid");
  await page.getByRole("button", { name: "Save task" }).click();
  await expect(
    page.getByRole("heading", { name: "Browser test task" }),
  ).toBeVisible();
  await shot(page, "08-task-details");
  await page.getByRole("link", { name: "Edit task", exact: true }).click();
  await expect(page.getByLabel("Title", { exact: true })).toHaveValue(
    "Browser test task",
  );
  await page.getByLabel("Title", { exact: true }).fill("Updated browser task");
  await shot(page, "09-edit-task");
  await page.getByRole("button", { name: "Save task" }).click();
  await page.getByRole("button", { name: "Mark completed" }).click();
  await expect(page.getByText("Completed", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Delete task", exact: true }).click();
  await shot(page, "10-delete-confirmation");
  await page.getByRole("button", { name: "Keep task" }).click();
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Delete task", exact: true }).click();
  await page.getByRole("button", { name: "Confirm delete" }).click();
  await expect(page.getByRole("heading", { name: "All tasks" })).toBeVisible();
  await page.getByLabel("Search tasks").fill("Updated browser task");
  await expect(
    page.getByRole("heading", { name: "No tasks found" }),
  ).toBeVisible();
  await shot(page, "11-empty-state");
  await page.goto("./#/missing");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await shot(page, "12-not-found");
});
test("loading, fetch failure and retry", async ({ page }) => {
  let fail = true;
  await page.route("**/data/tasks.json", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (fail) await route.fulfill({ status: 500, body: "error" });
    else await route.continue();
  });
  await page.goto("./#/login");
  await page.getByLabel("Email", { exact: true }).fill("student@example.com");
  await page.getByLabel("Password", { exact: true }).fill("demo123");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Loading tasks…");
  await shot(page, "13-loading");
  await expect(
    page.getByRole("heading", { name: "Unable to load tasks" }),
  ).toBeVisible();
  await shot(page, "14-fetch-error");
  fail = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(
    page.getByRole("heading", { name: "Your overview" }),
  ).toBeVisible();
});
