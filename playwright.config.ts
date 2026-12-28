import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const baseURL = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure", video: "off" },
  webServer: process.env.PORTFOLIO_TEST_URL ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port " + port,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 30000,
    env: { NEXT_TELEMETRY_DISABLED: "1", RESEND_API_KEY: "", CONTACT_FROM: "" },
  },
  projects: [
    { name: "Edge desktop", use: { ...devices["Desktop Edge"], channel: "msedge", viewport: { width: 1440, height: 960 } } },
    { name: "Edge WebGL", grep: /desktop WebGL scene/, use: { ...devices["Desktop Edge"], channel: "msedge", viewport: { width: 1040, height: 760 }, launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] } } },
    { name: "Chrome mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium", channel: "chrome" } },
    { name: "Chrome tablet", use: { ...devices["iPad (gen 7)"], defaultBrowserType: "chromium", channel: "chrome" } },
    ...(process.env.PORTFOLIO_EXTRA_BROWSERS ? [
      { name: "Firefox desktop", use: { ...devices["Desktop Firefox"], viewport: { width: 1366, height: 900 } } },
      { name: "WebKit mobile", use: { ...devices["iPhone 13"] } },
    ] : []),
  ],
});
