// playwright.config.js
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60 * 1000,
  expect: {
    timeout: 5000,
    // Threshold for visual comparisons (0-1)
    toHaveScreenshot: { threshold: 0.2 },
  },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // open: "never" — the default opens and serves the report on failure, which blocks the
  // run from exiting; view it with `npx playwright show-report` instead.
  reporter: [["html", { open: "never" }]],
  use: {
    // Disable animations for consistent screenshots
    reducedMotion: "reduce",
    actionTimeout: 0,
    trace: "on-first-retry",
    // Disable CSS animations and transitions
    extraHTTPHeaders: {
      "User-Agent": "Playwright-Test",
    },
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Additional animation disabling
        reducedMotion: "reduce",
      },
    },
  ],

  webServer: {
    // the specs hardcode 5174; vite.config.js defaults to 5173, so pin the port here.
    // --strictPort stops the spawned server drifting to 5175 if 5174 is taken.
    command: "npm run dev -- --port 5174 --strictPort",
    port: 5174,
    reuseExistingServer: !process.env.CI,
  },
});
