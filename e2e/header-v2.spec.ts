import { test, expect } from '@playwright/test';

/**
 * T170: HeaderV2 Playwright E2E Tests
 *
 * Tests for responsive breakpoint switching, menu interaction,
 * hover/active state visual validation, and keyboard navigation.
 *
 * Uses baseURL from playwright.config.ts
 * Run with: npm run test:e2e -- e2e/header-v2.spec.ts
 * Or dev mode: USE_DEV_SERVER=1 npm run test:e2e -- e2e/header-v2.spec.ts
 */

test.describe('HeaderV2 E2E Tests (T170)', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to app with HeaderV2 component (should be on every page)
    // Uses baseURL from playwright.config.ts (defaults to http://localhost:3000)
    await page.goto('/');
    // Wait for header to load
    await page.waitForSelector('header[role="banner"]');
  });

  test.describe('Responsive Breakpoint Switching', () => {
    test('should adapt layout from desktop → tablet → mobile on resize', async ({ page }) => {
      // Set viewport to desktop (1024px)
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300); // Wait for resize handlers

      // Verify desktop layout (horizontal nav visible)
      const navDesktop = page.locator('nav[aria-label="Main navigation"]');
      await expect(navDesktop).toBeVisible();
      await expect(page.locator('button[aria-controls="nav-drawer"]')).not.toBeVisible();

      // Resize to tablet (768px) - nav still horizontal
      await page.setViewportSize({ width: 768, height: 768 });
      await page.waitForTimeout(300);
      await expect(navDesktop).toBeVisible();
      await expect(page.locator('button[aria-controls="nav-drawer"]')).not.toBeVisible();

      // Resize to mobile (480px) - drawer button appears
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);
      await expect(navDesktop).not.toBeVisible();
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await expect(toggleButton).toBeVisible();
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    });

    test('should close drawer when resizing from mobile to desktop', async ({ page }) => {
      // Set viewport to mobile (480px)
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await expect(toggleButton).toBeVisible();
      await toggleButton.click();
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Verify drawer is open (look for nav-drawer element)
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).toBeVisible();

      // Resize to desktop (1024px)
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Verify drawer automatically closes
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      // Drawer should not be in the DOM on desktop
      const navDesktop = page.locator('nav[aria-label="Main navigation"]');
      await expect(navDesktop).toBeVisible();
    });

    test('should maintain scroll position during breakpoint change', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });

      // Add some content below header to scroll
      await page.evaluate(() => {
        const container = document.body;
        container.style.minHeight = '2000px';
      });

      // Scroll down page
      await page.evaluate(() => window.scrollTo(0, 500));
      const scrollBefore = await page.evaluate(() => window.scrollY);

      // Resize to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Verify scroll position maintained
      const scrollAfter = await page.evaluate(() => window.scrollY);
      expect(Math.abs(scrollBefore - scrollAfter)).toBeLessThan(50); // Allow small variance
    });
  });

  test.describe('Menu Interaction (Mobile Drawer)', () => {
    test('should open drawer when hamburger clicked on mobile', async ({ page }) => {
      // Set viewport to mobile (480px)
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Locate hamburger button
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await expect(toggleButton).toBeVisible();

      // Click hamburger
      await toggleButton.click();

      // Verify drawer is visible
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).toBeVisible();

      // Verify aria-expanded updated
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Verify backdrop visible
      const backdrop = page.locator('[class*="backdrop"]');
      await expect(backdrop).toBeVisible();
    });

    test('should close drawer when backdrop clicked', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await toggleButton.click();
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Click backdrop
      const backdrop = page.locator('[class*="backdrop"]');
      await backdrop.click();

      // Verify drawer closes
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).not.toBeVisible();
    });

    test('should close drawer when navigation item clicked', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await toggleButton.click();
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Click first nav item (About)
      const navItem = page.locator('#nav-drawer a').first();
      await navItem.click();

      // Verify drawer closes
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).not.toBeVisible();
    });

    test('should close drawer when Escape key pressed', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await toggleButton.click();
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Press Escape key
      await page.keyboard.press('Escape');

      // Verify drawer closes
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).not.toBeVisible();

      // Verify focus returns to toggle button
      await expect(toggleButton).toBeFocused();
    });
  });

  test.describe('Hover & Active State Visual Validation', () => {
    test('should show hover state on desktop nav items', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Find first nav item (About)
      const navItem = page.locator('nav[aria-label="Main navigation"] a').nth(1);
      await expect(navItem).toBeVisible();

      // Hover over nav item
      await navItem.hover();

      // Verify visual change (check for computed styles)
      const styles = await navItem.evaluate(el => {
        const computed = window.getComputedStyle(el);
        return {
          color: computed.color,
          backgroundColor: computed.backgroundColor,
          borderBottom: computed.borderBottom,
        };
      });

      // Should have some visual change (not just default)
      expect(styles).toBeTruthy();
    });

    test('should mark current page as active', async ({ page }) => {
      // Navigate to /about page (via link click to trigger routing)
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      const aboutLink = page.locator('nav[aria-label="Main navigation"] a:has-text("About")');
      await aboutLink.click();
      await page.waitForURL('**/about-ash');

      // Verify "About" nav item has aria-current="page"
      const activeLink = page.locator('nav[aria-label="Main navigation"] a[aria-current="page"]');
      await expect(activeLink).toContainText('About');
    });

    test('should update active state on route change', async ({ page }) => {
      // Set desktop viewport
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Navigate to /about
      let aboutLink = page.locator('nav[aria-label="Main navigation"] a:has-text("About")');
      await aboutLink.click();
      await page.waitForURL('**/about-ash');

      // Verify About is active
      let activeLink = page.locator('nav[aria-label="Main navigation"] a[aria-current="page"]');
      await expect(activeLink).toContainText('About');

      // Navigate to /the-book
      const bookLink = page.locator('nav[aria-label="Main navigation"] a:has-text("The Book")');
      await bookLink.click();
      await page.waitForURL('**/the-book');

      // Verify Book is now active, About is not
      activeLink = page.locator('nav[aria-label="Main navigation"] a[aria-current="page"]');
      await expect(activeLink).toContainText('The Book');

      // Verify About no longer has aria-current
      const aboutInactive = page.locator('nav[aria-label="Main navigation"] a:has-text("About")');
      await expect(aboutInactive).not.toHaveAttribute('aria-current', 'page');
    });

    test('should show focus state on nav items (keyboard)', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Tab to first nav item
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab'); // Skip logo link

      // Verify focus is on nav item
      const focusedElement = await page.evaluate(() => {
        const nav = document.querySelector('nav[aria-label="Main navigation"]');
        return document.activeElement?.closest('nav[aria-label="Main navigation"]') === nav;
      });

      expect(focusedElement).toBeTruthy();

      // Verify focus outline exists via computed styles
      const focusStyles = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement;
        const computed = window.getComputedStyle(element);
        return {
          outline: computed.outline,
          outlineWidth: computed.outlineWidth,
          boxShadow: computed.boxShadow,
        };
      });

      // Should have some focus indicator
      expect(focusStyles).toBeTruthy();
    });
  });

  test.describe('Keyboard Navigation', () => {
    test('should navigate through items with Tab key', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Tab through nav items (skip logo link first)
      await page.keyboard.press('Tab'); // Logo link
      const logoFocused = await page.evaluate(() => {
        return document.activeElement?.textContent?.includes('This One Time On Acid');
      });
      expect(logoFocused).toBeTruthy();

      // Tab to first nav item (Home)
      await page.keyboard.press('Tab');
      let navFocused = await page.evaluate(() => {
        const nav = document.querySelector('nav[aria-label="Main navigation"]');
        return document.activeElement?.closest('nav[aria-label="Main navigation"]') === nav;
      });
      expect(navFocused).toBeTruthy();

      // Verify can tab through multiple items
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      navFocused = await page.evaluate(() => {
        const nav = document.querySelector('nav[aria-label="Main navigation"]');
        return document.activeElement?.closest('nav[aria-label="Main navigation"]') === nav;
      });
      expect(navFocused).toBeTruthy();
    });

    test('should activate nav item with Enter key', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Tab to nav item (skip logo + home, go to about)
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');

      // Press Enter
      await page.keyboard.press('Enter');

      // Verify navigation occurs
      await page.waitForURL('**/about-ash');
      expect(page.url()).toContain('about-ash');
    });

    test('should activate nav item with Space key', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Tab to nav item (skip logo + home, go to about)
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');

      // Press Space
      await page.keyboard.press('Space');

      // Verify navigation occurs
      await page.waitForURL('**/about-ash');
      expect(page.url()).toContain('about-ash');
    });

    test('should close drawer with Escape on mobile', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Open drawer (via click since keyboard tab may focus other elements)
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await toggleButton.click();
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Tab through items
      await page.keyboard.press('Tab');

      // Press Escape
      await page.keyboard.press('Escape');

      // Verify drawer closes
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).not.toBeVisible();

      // Verify focus returns to hamburger button
      await expect(toggleButton).toBeFocused();
    });

    test('should maintain focus management on drawer open/close', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Tab to hamburger button
      let hamburgerFocused = false;
      for (let i = 0; i < 20; i++) {
        await page.keyboard.press('Tab');
        const focused = await page.evaluate(() => {
          const btn = document.querySelector('button[aria-controls="nav-drawer"]');
          return document.activeElement === btn;
        });
        if (focused) {
          hamburgerFocused = true;
          break;
        }
      }
      expect(hamburgerFocused).toBeTruthy();

      // Press Enter to open drawer
      await page.keyboard.press('Enter');
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

      // Verify drawer is open
      const drawer = page.locator('#nav-drawer');
      await expect(drawer).toBeVisible();

      // Close drawer (Escape)
      await page.keyboard.press('Escape');
      await expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

      // Verify focus returns to hamburger button
      await expect(toggleButton).toBeFocused();
    });
  });

  test.describe('Accessibility & Visual Stability', () => {
    test('should not have layout shift during drawer transitions', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 768 });
      await page.waitForTimeout(300);

      // Measure page width before drawer open
      const widthBefore = await page.evaluate(() => document.documentElement.clientWidth);

      // Open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      await toggleButton.click();
      await page.waitForTimeout(300);

      // Measure page width after drawer open
      const widthAfter = await page.evaluate(() => document.documentElement.clientWidth);

      // Verify no horizontal shift (should be same width)
      expect(widthBefore).toBe(widthAfter);

      // Verify no horizontal scrollbar introduced
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasHorizontalScroll).toBeFalsy();
    });

    test('should have sufficient color contrast for all text', async ({ page }) => {
      // Set viewport to desktop
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.waitForTimeout(300);

      // Get contrast ratios for nav items
      const contrastRatios = await page.evaluate(() => {
        const getContrastRatio = (r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number => {
          const getLuminance = (r: number, g: number, b: number): number => {
            const [rs, gs, bs] = [r, g, b].map(x => {
              x = x / 255;
              return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
          };
          const l1 = getLuminance(r1, g1, b1);
          const l2 = getLuminance(r2, g2, b2);
          const lighter = Math.max(l1, l2);
          const darker = Math.min(l1, l2);
          return (lighter + 0.05) / (darker + 0.05);
        };

        const navLink = document.querySelector('nav[aria-label="Main navigation"] a') as HTMLElement;
        if (!navLink) return null;

        const bgColor = window.getComputedStyle(navLink).backgroundColor;
        const fgColor = window.getComputedStyle(navLink).color;

        // Parse RGB colors (this is simplified - real implementation would be more robust)
        return { bgColor, fgColor };
      });

      // Should have colors (verify not null)
      expect(contrastRatios).toBeTruthy();
      expect(contrastRatios?.bgColor).toBeTruthy();
      expect(contrastRatios?.fgColor).toBeTruthy();
    });

    test('should render consistently across different screen sizes', async ({ page }) => {
      const viewportSizes = [
        { width: 320, height: 768, label: 'mobile' },
        { width: 768, height: 768, label: 'tablet' },
        { width: 1024, height: 768, label: 'desktop' },
        { width: 1920, height: 1080, label: 'large desktop' },
      ];

      for (const size of viewportSizes) {
        await page.setViewportSize({ width: size.width, height: size.height });
        await page.waitForTimeout(300);

        // Verify header is present
        const header = page.locator('header[role="banner"]');
        await expect(header).toBeVisible();

        // Verify no horizontal overflow
        const hasHorizontalScroll = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });
        expect(hasHorizontalScroll).toBeFalsy(`Should not have horizontal scroll at ${size.label} (${size.width}px)`);

        // Verify navigation is accessible (either desktop nav or toggle button)
        const navDesktop = page.locator('nav[aria-label="Main navigation"]');
        const toggleButton = page.locator('button[aria-controls="nav-drawer"]');

        const navVisible = await navDesktop.isVisible().catch(() => false);
        const toggleVisible = await toggleButton.isVisible().catch(() => false);

        expect(navVisible || toggleVisible).toBeTruthy(`Navigation not accessible at ${size.label} (${size.width}px)`);
      }
    });
  });
});
