import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  // Run once in normal CI; opt into three repetitions in the manual stress workflow.
  repeatEach: process.env.CI_STRESS === "1" ? 3 : 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: { baseURL: "http://127.0.0.1:4173/cautious-potato/mumbai-circuit/", trace: "retain-on-failure", screenshot: "only-on-failure", video: "retain-on-failure" },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-landscape-chromium", use: { ...devices["iPhone 13"], browserName: "chromium", viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } }
  ],
  webServer: { command: "npm run build:mumbai && npx vite preview --config vite.mumbai.config.js --host 127.0.0.1 --port 4173", url: "http://127.0.0.1:4173/cautious-potato/mumbai-circuit/", reuseExistingServer: !process.env.CI, timeout: 120000 }
});
