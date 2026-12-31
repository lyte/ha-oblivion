import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 120000,
  use: {
    baseURL: "http://127.0.0.1:4173",
    screenshot: "off",
  },
  webServer: {
    command: "npx vite --config vite.preview.config.ts --port 4173 --strictPort --host 127.0.0.1",
    port: 4173,
    reuseExistingServer: true,
  },
});
