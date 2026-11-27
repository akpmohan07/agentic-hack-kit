import { defineConfig } from "@playwright/test";

// QA runs against whatever is at BASE_URL: the local app, or the live deployed URL.
//   BASE_URL=http://localhost:3000 npx playwright test
//   BASE_URL=https://<app>.vercel.app npx playwright test
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  reporter: [["list"]],
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
