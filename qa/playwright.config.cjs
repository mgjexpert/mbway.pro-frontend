const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: ".",
  testMatch: [
    "design-002.spec.cjs",
    "auth-visual.spec.cjs",
    "design-003.spec.cjs",
    "phase1-release.spec.cjs",
  ],
  workers: 1,
  retries: 0,
  timeout: 30000,
  outputDir: "/workspace/mbway-visual-tools/design-003/results",
  reporter: [
    ["list"],
    [
      "html",
      {
        outputFolder: "/workspace/mbway-visual-tools/design-003/report",
        open: "never",
      },
    ],
  ],
  use: {
    baseURL: process.env.MBPRO_TEST_URL || "http://localhost:3000",
    locale: "pt-PT",
    timezoneId: "Europe/Lisbon",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
    launchOptions: {
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox"],
    },
  },
});
