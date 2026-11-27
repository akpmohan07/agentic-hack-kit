import { test, expect } from "@playwright/test";

// Template smoke test: the app serves a page with a heading. Kept generic on purpose,
// because $hack redesigns the home page. QA adds scenario-N.spec.ts next to it.
test("home renders", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.ok()).toBeTruthy();
  await expect(page.getByRole("heading").first()).toBeVisible();
});
