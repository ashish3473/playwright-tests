import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";
import { env } from "./utils/env";

/* Load .env (git-ignored). Real environment variables, e.g. CI secrets, take precedence. */
dotenv.config({ path: path.resolve(__dirname, ".env"), quiet: true });

const isCI = !!process.env.CI;

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  /* Fail the build on CI if test.only is left in the source code. */
  forbidOnly: isCI,
  /* No retries locally; 2 retries on CI to surface flaky tests. */
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: isCI
    ? [["html", { open: "never" }], ["github"]]
    : [["html"], ["list"]],

  use: {
    /* Set BASE_URL in .env or the environment, e.g. BASE_URL=https://staging.example.com npm test */
    baseURL: env.baseURL,

    /* Record a trace when a failed test is retried. */
    trace: "on-first-retry",
    /* Keep screenshots and videos only for failed tests. */
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Safari"] },
    },
    { name: "api", testDir: "./tests/api" },
  ],
});
