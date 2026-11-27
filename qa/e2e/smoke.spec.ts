import { test, expect } from "@playwright/test";

// Generic smoke test: the app at BASE_URL serves a page with visible content.
// QA adds scenario-N.spec.ts next to it.
test("app responds", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.ok()).toBeTruthy();
  await expect(page.locator("body")).not.toBeEmpty();
});
