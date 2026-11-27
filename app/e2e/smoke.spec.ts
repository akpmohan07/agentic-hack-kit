import { test, expect } from "@playwright/test";

// Template smoke test: proves the app and Playwright run. QA adds scenario-N.spec.ts next to it.
test("home renders the shop", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Liffey & Loom");
});
