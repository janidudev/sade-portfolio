import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  use: { baseURL: 'http://localhost:4173' },
  workers: 2,
  webServer: {
    command: 'pnpm start --port 4173',
    url: 'http://localhost:4173',
    timeout: 30_000,
    env: {
      PREVIEW_USERNAME: 'preview-test',
      PREVIEW_PASSWORD: 'fixture-password',
    },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
