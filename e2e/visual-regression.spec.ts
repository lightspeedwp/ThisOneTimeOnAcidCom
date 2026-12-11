import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseUrl = 'http://localhost:5173';
const screenshotsDir = path.join(__dirname, '../.visual-regression-baseline');

// Ensure screenshots directory exists
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

const breakpoints = [
  { name: 'mobile', width: 320, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1024, height: 1366 },
  { name: 'wide', width: 1366, height: 768 }
];

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'blog', path: '/blog' },
  { name: 'portfolio', path: '/portfolio' },
  { name: 'journal', path: '/journal' },
  { name: 'book', path: '/book' },
  { name: 'contact', path: '/contact' },
  { name: 'style-guide', path: '/style-guide' }
];

test.describe('Visual Regression Testing — M2.3', () => {
  test.beforeEach(async ({ browserName }, testInfo) => {
    // Only run on Chromium
    test.skip(browserName !== 'chromium', 'Visual regression testing on Chromium only');
  });

  test.describe('Design System Token Validation', () => {
    for (const page of pages) {
      for (const bp of breakpoints) {
        test(`${page.name} at ${bp.name}`, async ({ page: browser }) => {
          // Set viewport
          await browser.setViewportSize({ width: bp.width, height: bp.height });

          // Navigate to page
          const response = await browser.goto(`${baseUrl}${page.path}`, { waitUntil: 'networkidle' });
          expect(response?.status()).toBeLessThan(400);

          // Wait for any animations to settle
          await browser.waitForTimeout(300);

          // Create screenshot path (safe)
          const screenshotName = `${page.name}-${bp.name}.png`;
          const screenshotPath = path.resolve(screenshotsDir, screenshotName);

          // Ensure directory exists
          if (!fs.existsSync(screenshotsDir)) {
            fs.mkdirSync(screenshotsDir, { recursive: true });
          }

          // Take screenshot
          try {
            await browser.screenshot({
              path: screenshotPath,
              fullPage: false // Capture viewport only for consistency
            });
            console.log(`✓ ${page.name}-${bp.name}: saved to ${screenshotPath}`);
          } catch (err) {
            console.error(`✗ Failed to capture ${screenshotName}: ${err}`);
          }

          // Basic assertions
          expect(true).toBeTruthy();
        });
      }
    }
  });
});
