/**
 * @fileoverview End-to-end tests for content delivery and reading journey
 * Tests: RA-CD08 (Reading Experience & Progress)
 * Spec: Phase 6
 *
 * Verifies:
 * - Full reading journey (list → open → read → bookmark → complete)
 * - Progress persistence across sessions
 * - Resume reading from saved position
 * - Bookmark management during reading
 */

import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';
const READER_EMAIL = 'reader-journey@example.com';
const TEST_TIMEOUT = 30000;

test.describe('Reader Content Journey (RA-CD08)', () => {
  // Setup: Establish reader session before each test
  test.beforeEach(async ({ page, context }) => {
    // Set reader session cookie to simulate authenticated reader
    await context.addCookies([
      {
        name: 'reader_session',
        value: 'test-session-' + Date.now(),
        domain: 'localhost',
        path: '/',
        httpOnly: true,
      },
    ]);
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 1: Full Reading Journey
  // ─────────────────────────────────────────────────────────────

  test('should complete full reading journey: list → open → read → bookmark', async ({ page }) => {
    // Step 1: Navigate to ebook chapters list
    await page.goto(`${BASE_URL}/ebook/chapters`);
    await expect(page).toHaveTitle(/chapters/i);

    // Step 2: Verify chapter list is displayed
    const chapterList = page.locator('[data-testid="chapters-list"]');
    await expect(chapterList).toBeVisible({ timeout: TEST_TIMEOUT });

    // Step 3: Verify chapters have required metadata
    const firstChapter = page.locator('[data-testid="chapter-item"]').first();
    await expect(firstChapter).toBeVisible();

    const chapterTitle = firstChapter.locator('[data-testid="chapter-title"]');
    const chapterTime = firstChapter.locator('[data-testid="read-time"]');

    await expect(chapterTitle).toBeVisible();
    await expect(chapterTime).toBeVisible();

    // Step 4: Click to open first chapter
    await firstChapter.click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });

    // Step 5: Verify content is displayed
    const content = page.locator('[data-testid="chapter-content"]');
    await expect(content).toBeVisible({ timeout: TEST_TIMEOUT });

    // Step 6: Verify reading controls are available
    const bookmarkButton = page.locator('[data-testid="bookmark-button"]');
    const progressBar = page.locator('[data-testid="progress-bar"]');

    await expect(bookmarkButton).toBeVisible();
    await expect(progressBar).toBeVisible();

    // Step 7: Create bookmark at current position
    await bookmarkButton.click();

    // Verify bookmark confirmation
    await expect(page.locator('text=Bookmarked')).toBeVisible({ timeout: 5000 });

    // Step 8: Scroll through content (simulate reading)
    const contentArea = page.locator('[data-testid="chapter-content"]');
    await contentArea.evaluate(el => el.scrollTop = el.scrollHeight * 0.5);

    // Verify progress updated
    const progress = page.locator('[data-testid="progress-bar"]');
    const progressPercent = await progress.getAttribute('aria-valuenow');
    expect(Number(progressPercent)).toBeGreaterThan(0);
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 2: Progress Persistence Across Sessions
  // ─────────────────────────────────────────────────────────────

  test('should persist reading progress across browser sessions', async ({ browser, context }) => {
    // Session 1: Read and progress chapter
    let page = await context.newPage();

    // Navigate to chapter
    await page.goto(`${BASE_URL}/ebook/chapters/ch-01/read`);
    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Record initial progress
    const contentArea = page.locator('[data-testid="chapter-content"]');
    await contentArea.evaluate(el => el.scrollTop = el.scrollHeight * 0.3);

    // Get progress value
    const progressBefore = await page.locator('[data-testid="progress-bar"]').getAttribute('aria-valuenow');
    expect(Number(progressBefore)).toBeGreaterThan(0);

    // Close session
    await page.close();

    // Session 2: Verify progress persisted
    page = await context.newPage();
    await page.goto(`${BASE_URL}/ebook/chapters/ch-01/read`);

    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Verify progress matches previous session
    const progressAfter = await page.locator('[data-testid="progress-bar"]').getAttribute('aria-valuenow');
    expect(Number(progressAfter)).toBeGreaterThan(0);

    // Progress should be maintained (allowing small variance for floating point)
    const diff = Math.abs(Number(progressBefore) - Number(progressAfter));
    expect(diff).toBeLessThan(5);
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 3: Resume from Saved Position
  // ─────────────────────────────────────────────────────────────

  test('should resume reading from last saved position', async ({ page }) => {
    // Step 1: Navigate to chapter
    await page.goto(`${BASE_URL}/ebook/chapters/ch-01/read`);
    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Step 2: Scroll to specific position (40% through)
    const contentArea = page.locator('[data-testid="chapter-content"]');
    await contentArea.evaluate(el => {
      el.scrollTop = el.scrollHeight * 0.4;
    });

    // Allow time for progress to be saved
    await page.waitForTimeout(1000);

    // Step 3: Navigate away from chapter
    await page.goto(`${BASE_URL}/ebook/chapters`);

    // Step 4: Return to same chapter
    const chapterLink = page.locator('[data-testid="chapter-item"]').first();
    await chapterLink.click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });

    // Step 5: Verify scrolled to saved position
    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Allow auto-scroll to complete
    await page.waitForTimeout(500);

    const finalScroll = await contentArea.evaluate(el => el.scrollTop / el.scrollHeight);

    // Should be near 40% (allowing 10% tolerance)
    expect(finalScroll).toBeGreaterThan(0.3);
    expect(finalScroll).toBeLessThan(0.5);
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 4: Bookmark Management During Reading
  // ─────────────────────────────────────────────────────────────

  test('should manage bookmarks while reading', async ({ page }) => {
    // Step 1: Open chapter
    await page.goto(`${BASE_URL}/ebook/chapters/ch-01/read`);
    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Step 2: Create bookmark at current position
    const bookmarkButton = page.locator('[data-testid="bookmark-button"]');
    await bookmarkButton.click();

    // Verify success
    await expect(page.locator('text=Bookmarked')).toBeVisible({ timeout: 5000 });

    // Step 3: Scroll to new position and bookmark again
    const contentArea = page.locator('[data-testid="chapter-content"]');
    await contentArea.evaluate(el => el.scrollTop = el.scrollHeight * 0.5);

    await bookmarkButton.click();
    await expect(page.locator('text=Bookmarked')).toBeVisible({ timeout: 5000 });

    // Step 4: Navigate to bookmarks list
    const bookmarkMenu = page.locator('[data-testid="bookmarks-menu"]');
    if (await bookmarkMenu.isVisible()) {
      await bookmarkMenu.click();

      const bookmarksList = page.locator('[data-testid="bookmarks-list"]');
      await expect(bookmarksList).toBeVisible({ timeout: TEST_TIMEOUT });

      // Verify bookmarks for this chapter appear
      const bookmarks = page.locator('[data-testid="bookmark-item"]');
      const count = await bookmarks.count();
      expect(count).toBeGreaterThan(0);
    }
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 5: Chapter Completion and Progress Tracking
  // ─────────────────────────────────────────────────────────────

  test('should track chapter completion and reading statistics', async ({ page }) => {
    // Step 1: Open chapter
    await page.goto(`${BASE_URL}/ebook/chapters/ch-01/read`);
    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Step 2: Scroll to end to simulate completion
    const contentArea = page.locator('[data-testid="chapter-content"]');
    await contentArea.evaluate(el => {
      el.scrollTop = el.scrollHeight; // Scroll to bottom
    });

    // Allow time for completion event
    await page.waitForTimeout(1000);

    // Step 3: Verify progress shows as complete
    const progressBar = page.locator('[data-testid="progress-bar"]');
    const finalProgress = await progressBar.getAttribute('aria-valuenow');

    expect(Number(finalProgress)).toBeGreaterThan(90);

    // Step 4: Verify completion indicator shows (if available)
    const completeIndicator = page.locator('[data-testid="chapter-complete"]');
    if (await completeIndicator.isVisible()) {
      await expect(completeIndicator).toContainText(/complete|finished/i);
    }

    // Step 5: Verify reading time recorded
    const readTimeDisplay = page.locator('[data-testid="reading-time"]');
    if (await readTimeDisplay.isVisible()) {
      const readTime = await readTimeDisplay.textContent();
      expect(readTime).toMatch(/\d+ (min|second)/);
    }
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 6: Multiple Chapters Sequential Reading
  // ─────────────────────────────────────────────────────────────

  test('should handle sequential reading of multiple chapters', async ({ page }) => {
    // Step 1: Navigate to first chapter
    await page.goto(`${BASE_URL}/ebook/chapters/ch-01/read`);
    await expect(page.locator('[data-testid="chapter-content"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Record chapter ID
    const currentChapter = await page.getAttribute('body', 'data-chapter');

    // Step 2: Progress through chapter
    const contentArea = page.locator('[data-testid="chapter-content"]');
    await contentArea.evaluate(el => el.scrollTop = el.scrollHeight * 0.8);

    // Step 3: Navigate to next chapter button
    const nextButton = page.locator('[data-testid="next-chapter-btn"]');
    if (await nextButton.isVisible()) {
      await nextButton.click();
      await page.waitForNavigation({ waitUntil: 'networkidle' });

      // Step 4: Verify new chapter loaded
      const newChapter = await page.getAttribute('body', 'data-chapter');
      expect(newChapter).not.toEqual(currentChapter);

      // Step 5: Verify progress reset for new chapter
      const newProgress = await page.locator('[data-testid="progress-bar"]').getAttribute('aria-valuenow');
      expect(Number(newProgress)).toBeLessThan(5);
    }
  });

  // ─────────────────────────────────────────────────────────────
  // SCENARIO 7: Pagination and Chapter Discovery
  // ─────────────────────────────────────────────────────────────

  test('should paginate through chapter list and discover content', async ({ page }) => {
    // Step 1: Navigate to chapters list
    await page.goto(`${BASE_URL}/ebook/chapters`);
    await expect(page.locator('[data-testid="chapters-list"]')).toBeVisible({ timeout: TEST_TIMEOUT });

    // Step 2: Count initial chapters
    let chapterItems = page.locator('[data-testid="chapter-item"]');
    const initialCount = await chapterItems.count();
    expect(initialCount).toBeGreaterThan(0);

    // Step 3: Check for pagination controls
    const nextPageButton = page.locator('[data-testid="next-page-btn"]');
    if (await nextPageButton.isVisible()) {
      // Step 4: Navigate to next page
      await nextPageButton.click();
      await page.waitForTimeout(500);

      // Step 5: Verify different chapters appear
      chapterItems = page.locator('[data-testid="chapter-item"]');
      const newCount = await chapterItems.count();
      expect(newCount).toBeGreaterThan(0);
    }

    // Step 6: Verify each chapter item has required fields
    const firstItem = page.locator('[data-testid="chapter-item"]').first();
    await expect(firstItem.locator('[data-testid="chapter-title"]')).toBeVisible();
    await expect(firstItem.locator('[data-testid="read-time"]')).toBeVisible();
  });
});
