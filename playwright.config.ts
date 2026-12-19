import { defineConfig, devices } from "@playwright/test"
import fs from "node:fs"

const systemChrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const useSystemChrome = fs.existsSync(systemChrome)
const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3060"

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    ...(useSystemChrome
      ? {
          launchOptions: {
            executablePath: systemChrome,
          },
        }
      : {}),
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "pnpm exec next start -H 127.0.0.1 -p 3060",
        url: baseURL,
        reuseExistingServer: false,
        timeout: 60000,
      },
})
