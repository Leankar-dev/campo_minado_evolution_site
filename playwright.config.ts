import { defineConfig, devices } from '@playwright/test';

// A suíte inteira roda nos três motores de navegador; celular e tablet
// rodam a jornada, que já define o próprio aparelho.
const journey = /journey\.spec\.ts/;

export default defineConfig({
  testDir: './tests/e2e',
  // O Firefox automatizado é lento nos testes que percorrem muitas páginas.
  timeout: 60_000,
  use: { baseURL: 'http://localhost:4321' },
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'android', testMatch: journey, use: { ...devices['Pixel 7'] } },
    { name: 'iphone', testMatch: journey, use: { ...devices['iPhone 13'] } },
    { name: 'tablet', testMatch: journey, use: { ...devices['iPad Mini'] } },
  ],
});
