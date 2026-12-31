import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
test("redesign screens stay accessible on mobile and desktop", async ({
  page,
}) => {
  test.setTimeout(120000);
  const root = process.env.EVIDENCE_DIR ?? "evidence/graphite";
  fs.mkdirSync(`${root}/reports`, { recursive: true });
  fs.mkdirSync(`${root}/screenshots`, { recursive: true });
  await page.goto("./#/login");
  let result = await new AxeBuilder({ page }).analyze();
  expect(result.violations).toEqual([]);
  await page.getByLabel("Email", { exact: true }).fill("student@example.com");
  await page.getByLabel("Password", { exact: true }).fill("demo123");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await page.getByRole("heading", { name: "Your overview" }).waitFor();
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 960 });
    for (const [name, route, heading] of [
      ["overview", "/", "Your overview"],
      ["add", "/tasks/new", "Add task"],
      ["details", "/tasks/1", "Plan the study week"],
    ]) {
      await page.goto(`./#${route}`);
      await page.getByRole("heading", { name: heading, exact: true }).waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: `${root}/screenshots/${name}-${width}.png`,
        fullPage: true,
        animations: "disabled",
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      result = await new AxeBuilder({ page }).analyze();
      fs.writeFileSync(
        `${root}/reports/axe-${name}-${width}.json`,
        JSON.stringify(result, null, 2),
      );
      expect(result.violations).toEqual([]);
    }
  }
});
