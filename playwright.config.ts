import { defineConfig } from '@playwright/test';
import fs from 'node:fs';
const chromium = '/opt/pw-browsers/chromium';
export default defineConfig({
  testDir: 'tests', timeout: 60_000, reporter: 'list', use: { trace: 'off', launchOptions: fs.existsSync(chromium) ? { executablePath: chromium, args: ['--no-sandbox'] } : {} },
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run build && npx next start -p 3000', url: 'http://localhost:3000/es', reuseExistingServer: true, timeout: 240_000 },
});
