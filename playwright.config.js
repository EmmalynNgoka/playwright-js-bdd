// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://www.tesco.com/',
    headless: false,
    viewport: { width: 1280, height: 720 },
    trace: 'on-first-retry'
  },
  reporter: 'html'
});
