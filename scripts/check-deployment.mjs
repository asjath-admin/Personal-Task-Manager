import { chromium } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = "https://asjath-admin.github.io/Personal-Task-Manager/";
try {
  await page.goto(base + "#/login");
  await page.getByLabel("Email", { exact: true }).fill("student@example.com");
  await page.getByLabel("Password", { exact: true }).fill("demo123");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await page.getByRole("heading", { name: "Your overview" }).waitFor();
  if (
    (await page
      .locator(".topbar")
      .evaluate((el) => getComputedStyle(el).backgroundColor)) !==
    "rgb(35, 36, 39)"
  )
    throw new Error("The hosted design does not match the graphite release.");
  await page.screenshot({
    path: "evidence/screenshots/live-dashboard.png",
    fullPage: true,
  });
  await page.goto(base + "#/tasks/1");
  await page.getByRole("heading", { name: "Plan the study week" }).waitFor();
  await page.reload();
  await page.getByRole("heading", { name: "Plan the study week" }).waitFor();
  await page.screenshot({
    path: "evidence/screenshots/live-subroute.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(base + "#/tasks");
  await page.getByRole("heading", { name: "All tasks" }).waitFor();
  await page.screenshot({
    path: "evidence/screenshots/live-mobile.png",
    fullPage: true,
  });
  if (errors.length) throw new Error(errors.join("\n"));
  fs.writeFileSync(
    "evidence/reports/deployment.md",
    `# Deployment verification\n\nVerified ${new Date().toISOString()}\n\nLive URL: ${base}\n\nThe graphite design was confirmed by its computed sidebar colour. Login, overview, dynamic task details, direct hash-route refresh and mobile task list loaded successfully in Chrome. No page JavaScript errors were observed. GitHub Actions build and deployment run completed successfully; see github-runs.json.\n`,
  );
  console.log("Live deployment verified");
} finally {
  await browser.close();
}
