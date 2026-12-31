import { defineConfig } from "vitest/config";
export default defineConfig({
  base: "/Personal-Task-Manager/",
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    include: ["src/**/*.test.tsx", "src/**/*.test.ts"],
  },
});
