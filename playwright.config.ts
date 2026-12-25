import { defineConfig } from '@playwright/test';
import { projectBase } from './src/project-base';

const origin = 'http://127.0.0.1:4173';
const baseURL = origin + projectBase(process.env.GITHUB_REPOSITORY, process.env.PAGES_BASE_PATH || undefined);

export default defineConfig({
  testDir: 'tests/browser',
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
});
