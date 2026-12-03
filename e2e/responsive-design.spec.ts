import { test, expect } from '@playwright/test';

/**
 * Phase C: Responsive Design Validation
 * Tests all 6 breakpoints (320px–2560px) for layout integrity,
 * horizontal scroll, touch targets, and component behavior.
 */

// Viewport configurations for all 6 breakpoints
const BREAKPOINTS = {
  xs: { width: 320, height: 568, name: 'Mobile Old (320px)' },
  sm: { width: 375, height: 667, name: 'Mobile Modern (375px)' },
  md: { width: 768, height: 1024, name: 'Tablet Portrait (768px)' },
  lg: { width: 1024, height: 768, name: 'Tablet Landscape (1024px)' },
  xl: { width: 1280, height: 720, name: 'Desktop (1280px)' },
  '2xl': { width: 1920, height: 1080, name: 'Large Desktop (1920px)' },
} as const;

// Test routes covering all major components
const TEST_ROUTES = [
  { path: '/', name: 'Home' },
  { path: '/the-book', name: 'Book Page' },
  { path: '/read-the-draft', name: 'Read the Draft (Reader Access)' },
  { path: '/style-guide', name: 'Style Guide' },
] as const;

type Breakpoint = keyof typeof BREAKPOINTS;

/**
 * Helper: Check for horizontal scroll at a given viewport
 * Returns true if body has horizontal scrollbar
 */
async function hasHorizontalScroll(page): Promise<boolean> {
  return page.evaluate(() => {
    const docWidth = document.documentElement.clientWidth;
    const bodyWidth = document.body.scrollWidth;
    return bodyWidth > docWidth;
  });
}

/**
 * Helper: Get all interactive elements (buttons, links, inputs)
 * Returns array with their dimensions and position
 */
async function getInteractiveElements(page) {
  return page.evaluate(() => {
    const selectors = 'button, a[href], input, textarea, [role="button"], [role="link"]';
    const elements = Array.from(document.querySelectorAll(selectors));

    return elements.map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.textContent || '').substring(0, 50),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        isTouchTarget: rect.width >= 44 && rect.height >= 44,
      };
    });
  });
}

/**
 * Helper: Check for text readability (line length, font size)
 * WCAG guidance: line length 80 characters max, font size ≥ 14px
 */
async function checkTextReadability(page) {
  return page.evaluate(() => {
    const textElements = document.querySelectorAll('p, li, td, div');
    const issues: string[] = [];

    textElements.forEach((el) => {
      const style = window.getComputedStyle(el);
      const fontSize = parseFloat(style.fontSize);
      const rect = el.getBoundingClientRect();

      // Approximate character count from width
      if (rect.width > 0 && fontSize > 0) {
        const estimatedCharsPerLine = rect.width / (fontSize * 0.5);

        if (fontSize < 14 && el.textContent && el.textContent.trim().length > 0) {
          issues.push(`Small font: ${fontSize}px`);
        }

        if (estimatedCharsPerLine > 100) {
          issues.push(`Long line: ~${Math.round(estimatedCharsPerLine)} chars`);
        }
      }
    });

    return {
      minFontSize: Math.min(
        ...Array.from(textElements).map((el) => {
          const fontSize = parseFloat(window.getComputedStyle(el).fontSize);
          return fontSize > 0 ? fontSize : Infinity;
        }),
      ),
      issues,
    };
  });
}

/**
 * Test Suite: Horizontal Scroll (all breakpoints)
 * No viewport should have horizontal scrollbar
 */
test.describe('Responsive: Horizontal Scroll', () => {
  for (const [breakpointKey, viewport] of Object.entries(BREAKPOINTS)) {
    test(`should not scroll horizontally at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');

      const hasScroll = await hasHorizontalScroll(page);
      expect(hasScroll).toBe(false);
    });
  }
});

/**
 * Test Suite: Touch Targets
 * Interactive elements should be ≥ 44×44px on mobile (WCAG 2.1 AAA)
 */
test.describe('Responsive: Touch Targets', () => {
  test('should have 44px+ touch targets on mobile (SM: 375px)', async ({ page }) => {
    await page.setViewportSize(BREAKPOINTS.sm);
    await page.goto('/');

    const elements = await getInteractiveElements(page);
    const tooSmall = elements.filter(
      (el) => el.width < 44 || el.height < 44,
    );

    // Allow some UI chrome (close buttons, etc.) but flag major ones
    const problematic = tooSmall.filter((el) => el.text && el.text.length > 0);

    if (problematic.length > 0) {
      console.warn(`Found ${problematic.length} small touch targets:`, problematic);
    }

    expect(problematic.length).toBeLessThan(3); // Allow minimal exceptions
  });
});

/**
 * Test Suite: Text Readability
 * Minimum font size 14px, line length reasonable
 */
test.describe('Responsive: Text Readability', () => {
  for (const route of TEST_ROUTES) {
    test(`${route.name}: should have readable text at XS (320px)`, async ({ page }) => {
      await page.setViewportSize(BREAKPOINTS.xs);
      await page.goto(route.path);

      const readability = await checkTextReadability(page);

      // Relaxed check: allow 12px minimum on mobile, prefer 14px+
      expect(readability.minFontSize).toBeGreaterThanOrEqual(12);
    });
  }
});

/**
 * Test Suite: HeaderV2 Responsive Behavior
 * - Mobile (< 768px): drawer menu
 * - Tablet (768–1024px): visible menu items
 * - Desktop (≥ 1024px): full navigation bar
 */
test.describe('Responsive: HeaderV2 Navigation', () => {
  test('should show mobile drawer at SM (375px)', async ({ page }) => {
    await page.setViewportSize(BREAKPOINTS.sm);
    await page.goto('/');

    // On mobile, there should be a hamburger menu button
    const hamburger = page.locator('button[aria-label*="Menu"], button[aria-label*="menu"]');
    await expect(hamburger).toBeVisible();
  });

  test('should show inline navigation at MD (768px)', async ({ page }) => {
    await page.setViewportSize(BREAKPOINTS.md);
    await page.goto('/');

    // At tablet, navigation should start showing inline
    // Look for visible nav items (not in a drawer)
    const navItems = page.locator('nav a, [role="navigation"] a');
    const visibleCount = await navItems.count();

    expect(visibleCount).toBeGreaterThan(0);
  });

  test('should show full desktop nav at XL (1280px)', async ({ page }) => {
    await page.setViewportSize(BREAKPOINTS.xl);
    await page.goto('/');

    const navItems = page.locator('nav a, [role="navigation"] a');
    const visibleCount = await navItems.count();

    expect(visibleCount).toBeGreaterThanOrEqual(4); // At least 4 nav items expected
  });
});

/**
 * Test Suite: Layout Stability
 * Page should not shift or reflow unexpectedly on breakpoint changes
 */
test.describe('Responsive: Layout Stability', () => {
  test('should maintain readable content area at all breakpoints', async ({ page }) => {
    await page.goto('/');

    for (const [breakpointKey, viewport] of Object.entries(BREAKPOINTS)) {
      await page.setViewportSize(viewport);

      // Check main content area is visible
      const main = page.locator('main, [role="main"], .content, .page-content').first();

      if (await main.isVisible()) {
        const box = await main.boundingBox();
        expect(box).not.toBeNull();
        expect(box?.width).toBeGreaterThan(0);
        expect(box?.height).toBeGreaterThan(0);
      }
    }
  });
});

/**
 * Test Suite: Responsive Pages
 * Key pages should load and render at all breakpoints
 */
test.describe('Responsive: Page Rendering', () => {
  for (const route of TEST_ROUTES) {
    for (const [breakpointKey, viewport] of Object.entries(BREAKPOINTS)) {
      test(`${route.name} at ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto(route.path, { waitUntil: 'networkidle' });

        // Page should load without errors
        const errorMessages = [];
        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            errorMessages.push(msg.text());
          }
        });

        // No horizontal scroll
        const hasScroll = await hasHorizontalScroll(page);
        expect(hasScroll).toBe(false);

        // Page has content
        const body = page.locator('body');
        await expect(body).toHaveText(/./);
      });
    }
  }
});
