import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL:
      process.env.APP_URL ?? "http://127.0.0.1:5173/Personal-Task-Manager/",
    channel: process.env.CI ? undefined : "chrome",
    headless: true,
  },
  webServer: process.env.APP_URL
    ? undefined
    : {
        command: "npm run dev",
        url: "http://127.0.0.1:5173/Personal-Task-Manager/",
        reuseExistingServer: true,
      },
});
