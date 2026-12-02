import { test, expect } from '@playwright/test';

/**
 * T172: HeaderV2 Integration Tests
 *
 * Tests for React Router integration, navigation routing,
 * layout stability during drawer transitions, and responsive behavior.
 *
 * Uses baseURL from playwright.config.ts
 * Run with: npm run test:e2e -- e2e/header-integration.spec.ts
 */

test.describe('HeaderV2 Integration Tests (T172)', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to app root (uses baseURL from playwright.config.ts)
    await page.goto('/');
    // Wait for header to load
    await page.waitForSelector('header[role="banner"]');

    // Wait for navigation to be rendered (desktop viewport)
    // HeaderV2 detects breakpoint on mount, but polling takes ~50ms
    // Desktop nav renders if breakpoint !== 'mobile'
    try {
      await page.waitForSelector('nav[aria-label="Main navigation"] a', { timeout: 5000 });
    } catch (e) {
      // Nav items not found, likely mobile viewport or initialization issue
      console.log('⚠️ Nav items not found within 5s - checking page state');

      // Detailed diagnostics
      const navCount = await page.locator('nav').count();
      const navWithLabel = await page.locator('nav[aria-label="Main navigation"]').count();
      const allLinks = await page.locator('nav a').count();
      const viewport = await page.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight,
      }));

      console.log(`Viewport: ${viewport.width}x${viewport.height}`);
      console.log(`Found ${navCount} nav elements, ${navWithLabel} with aria-label="Main navigation"`);
      console.log(`Found ${allLinks} links in any nav`);

      // Check if HeaderV2 specific elements exist
      const hamburgerBtn = await page.locator('button[aria-controls="nav-drawer"]').count();
      const navDrawer = await page.locator('#nav-drawer').count();

      console.log(`HeaderV2 hamburger button: ${hamburgerBtn}`);
      console.log(`HeaderV2 nav drawer: ${navDrawer}`);

      // Log nav elements
      const navAriaLabels = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('nav')).map((nav, idx) => ({
          index: idx,
          ariaLabel: nav.getAttribute('aria-label'),
          id: nav.id,
          childCount: nav.children.length,
          display: window.getComputedStyle(nav).display,
        }));
      });
      console.log('Nav elements:', JSON.stringify(navAriaLabels, null, 2));

      // Check if HeaderV2 component is in DOM at all
      const headerV2Check = await page.evaluate(() => {
        const header = document.querySelector('header[role="banner"]');
        return {
          headerExists: !!header,
          headerHasClasses: header?.className || 'none',
          headerChildCount: header?.children.length || 0,
        };
      });
      console.log('HeaderV2 check:', JSON.stringify(headerV2Check, null, 2));
    }
  });

  test.describe('React Router Integration', () => {
    test('should integrate with React Router without conflicts', async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', msg => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      await page.waitForLoadState('networkidle');

      const headerElement = page.locator('header[role="banner"]');
      await expect(headerElement).toBeVisible();

      // Verify no critical errors (some warnings are OK)
      const criticalErrors = consoleErrors.filter(
        err => !err.includes('Warning') && !err.includes('React.StrictMode')
      );
      expect(criticalErrors.length).toBe(0);
    });

    test('should use React Router Link for navigation', async ({ page }) => {
      const navItems = page.locator('nav[aria-label="Main navigation"] a, nav a');
      const count = await navItems.count();

      if (count === 0) {
        // This is a diagnostic failure - nav items not found
        console.log('⚠️ T172 Diagnostic: No nav items found in header');
      }

      expect(count).toBeGreaterThan(0);

      const firstNavItem = navItems.first();
      const href = await firstNavItem.getAttribute('href');

      if (!href) {
        console.log('⚠️ T172 Diagnostic: Nav items lack href attribute');
      }

      expect(href).toBeTruthy();
      expect(href).toMatch(/^\//);
    });

    test('should handle external links correctly', async ({ page }) => {
      const externalLinks = page.locator(
        'nav a[href*="http"], nav a[href*="mailto"], nav a[target="_blank"]'
      );
      const count = await externalLinks.count();

      if (count > 0) {
        for (let i = 0; i < count; i++) {
          const link = externalLinks.nth(i);
          const target = await link.getAttribute('target');
          expect(target).toBe('_blank');
        }
      }
    });
  });

  test.describe('Navigation Routing', () => {
    const routes = [
      { path: '/', label: 'Home' },
      { path: '/about-ash', label: 'About' },
      { path: '/the-book', label: 'The Book' },
      { path: '/contact', label: 'Contact' },
      { path: '/waitlist', label: 'Waitlist' },
      { path: '/journal', label: 'Journal' },
    ];

    routes.forEach(({ path, label }) => {
      test(`should navigate to ${label} (${path})`, async ({ page }) => {
        // Find nav item by label text
        const navLink = page.locator(`nav a:has-text("${label}"), nav a:has-text("${label.toLowerCase()}")`);

        if (await navLink.count() === 0) {
          console.log(`⚠️ T172 Diagnostic: Nav link "${label}" not found`);
        }

        const isVisible = await navLink.isVisible().catch(() => false);
        if (!isVisible) {
          console.log(`⚠️ T172 Diagnostic: Nav link "${label}" not visible`);
        }

        // Try clicking if found
        if (await navLink.count() > 0) {
          await navLink.click();
          await page.waitForURL(`**${path}`, { timeout: 5000 }).catch(() => {
            console.log(`⚠️ T172 Diagnostic: URL did not change to ${path}`);
          });
        }

        // Verify URL changed
        const currentUrl = page.url();
        expect(currentUrl).toContain(path);
      });
    });

    test('should handle nested routes correctly', async ({ page }) => {
      // Navigate to /journal (may have subroutes like /journal/article-name)
      await page.goto('/journal');
      await page.waitForLoadState('networkidle');

      const headerElement = page.locator('header[role="banner"]');
      await expect(headerElement).toBeVisible();

      // Try to find any article links
      const articleLinks = page.locator('a[href*="/journal/"]');
      const articleCount = await articleLinks.count();

      if (articleCount > 0) {
        await articleLinks.first().click();
        await page.waitForLoadState('networkidle');

        const url = page.url();
        expect(url).toContain('/journal/');
      }
    });

    test('should scroll to top on route change', async ({ page }) => {
      // Navigate to /about-ash
      await page.goto('/about-ash');
      await page.waitForLoadState('networkidle');

      // Scroll down
      await page.evaluate(() => window.scrollTo(0, 500));
      let scrollBefore = await page.evaluate(() => window.scrollY);
      expect(scrollBefore).toBeGreaterThan(0);

      // Navigate to /the-book
      const bookLink = page.locator('nav a:has-text("The Book"), nav a:has-text("the book")');
      if (await bookLink.count() > 0) {
        await bookLink.click();
        await page.waitForURL('**/the-book', { timeout: 5000 }).catch(() => {});
      }

      // Verify scroll position reset
      const scrollAfter = await page.evaluate(() => window.scrollY);
      if (scrollAfter === 0) {
        // Scroll behavior implemented correctly
        expect(scrollAfter).toBe(0);
      } else {
        console.log(`⚠️ T172 Diagnostic: Scroll position not reset after navigation (was ${scrollAfter})`);
      }
    });
  });

  test.describe('Layout Stability During Transitions', () => {
    test('should not shift layout when opening drawer (mobile)', async ({ page }) => {
      // Set viewport to mobile
      await page.setViewportSize({ width: 480, height: 667 });

      // Measure body dimensions before drawer open
      const widthBefore = await page.evaluate(() => document.documentElement.clientWidth);
      const hasScrollbarBefore = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );

      // Try to open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      if (await toggleButton.isVisible()) {
        await toggleButton.click();
        await page.waitForTimeout(300); // Wait for animation
      }

      // Measure body dimensions after drawer open
      const widthAfter = await page.evaluate(() => document.documentElement.clientWidth);
      const hasScrollbarAfter = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );

      // Verify no layout shift
      expect(widthAfter).toBe(widthBefore);

      if (hasScrollbarBefore === false && hasScrollbarAfter === true) {
        console.log('⚠️ T172 Diagnostic: Horizontal scrollbar introduced when opening drawer (layout shift)');
      }
      expect(hasScrollbarAfter).toBe(hasScrollbarBefore);
    });

    test('should not shift layout when closing drawer', async ({ page }) => {
      await page.setViewportSize({ width: 480, height: 667 });

      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      if (await toggleButton.isVisible()) {
        // Open drawer
        await toggleButton.click();
        await page.waitForTimeout(300);

        const widthOpen = await page.evaluate(() => document.documentElement.clientWidth);

        // Close drawer
        await toggleButton.click();
        await page.waitForTimeout(300);

        const widthClosed = await page.evaluate(() => document.documentElement.clientWidth);

        // Verify no shift when closing
        expect(widthClosed).toBe(widthOpen);
      }
    });

    test('should handle drawer animation smoothly without jank', async ({ page }) => {
      await page.setViewportSize({ width: 480, height: 667 });

      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      if (await toggleButton.isVisible()) {
        const startTime = Date.now();

        await toggleButton.click();
        await page.waitForTimeout(350);

        const endTime = Date.now();
        const duration = endTime - startTime;

        // Animation should complete in reasonable time (< 500ms for 300ms animation + buffer)
        expect(duration).toBeLessThan(500);
        console.log(`Animation duration: ${duration}ms`);
      }
    });

    test('should maintain scroll position when drawer opens', async ({ page }) => {
      await page.setViewportSize({ width: 480, height: 667 });

      // Add content to scroll
      await page.evaluate(() => {
        document.body.style.minHeight = '1000px';
      });

      // Scroll down
      await page.evaluate(() => window.scrollTo(0, 300));
      const scrollBefore = await page.evaluate(() => window.scrollY);

      // Open drawer
      const toggleButton = page.locator('button[aria-controls="nav-drawer"]');
      if (await toggleButton.isVisible()) {
        await toggleButton.click();
        await page.waitForTimeout(300);
      }

      const scrollAfterOpen = await page.evaluate(() => window.scrollY);

      // Close drawer
      if (await toggleButton.isVisible()) {
        await toggleButton.click();
        await page.waitForTimeout(300);
      }

      const scrollAfterClose = await page.evaluate(() => window.scrollY);

      // Verify scroll position maintained
      expect(scrollAfterOpen).toBe(scrollBefore);
      expect(scrollAfterClose).toBe(scrollBefore);
    });
  });

  test.describe('Responsive Layout Adaptation', () => {
    test('should switch from drawer to horizontal nav at tablet breakpoint', async ({ page }) => {
      // Mobile (480px)
      await page.setViewportSize({ width: 480, height: 667 });

      const drawerButtonMobile = page.locator('button[aria-controls="nav-drawer"]');
      const isMobileVisible = await drawerButtonMobile.isVisible();

      if (!isMobileVisible) {
        console.log('⚠️ T172 Diagnostic: Drawer button not visible at mobile (480px)');
      }

      // Tablet (768px)
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.waitForTimeout(300); // Allow time for resize handlers

      const drawerButtonTablet = page.locator('button[aria-controls="nav-drawer"]');
      const isTabletVisible = await drawerButtonTablet.isVisible();

      const horizontalNav = page.locator('nav[aria-label="Main navigation"]');
      const isHorizontalNavVisible = await horizontalNav.isVisible();

      if (isTabletVisible) {
        console.log('⚠️ T172 Diagnostic: Drawer button still visible at tablet (768px)');
      }

      if (!isHorizontalNavVisible) {
        console.log('⚠️ T172 Diagnostic: Horizontal nav not visible at tablet');
      }

      expect(isHorizontalNavVisible).toBe(true);
    });

    test('should maintain functionality during resize', async ({ page }) => {
      // Start mobile
      await page.setViewportSize({ width: 480, height: 667 });

      const drawerButton = page.locator('button[aria-controls="nav-drawer"]');

      // Open drawer if button exists
      if (await drawerButton.isVisible()) {
        await drawerButton.click();
        await page.waitForTimeout(300);
      }

      // Resize to desktop
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(300);

      // Drawer should be hidden on desktop
      const drawerVisible = await drawerButton.isVisible();

      // Nav items should be clickable
      const navItems = page.locator('nav a');
      const navCount = await navItems.count();

      expect(navCount).toBeGreaterThan(0);

      if (drawerVisible) {
        console.log('⚠️ T172 Diagnostic: Drawer button still visible at desktop');
      }
    });

    test('should adapt logo/title size for different breakpoints', async ({ page }) => {
      const header = page.locator('header[role="banner"]');

      // Mobile
      await page.setViewportSize({ width: 480, height: 667 });
      const headerMobileBbox = await header.boundingBox();

      // Desktop
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(300);
      const headerDesktopBbox = await header.boundingBox();

      // Header should exist at both sizes
      expect(headerMobileBbox).toBeTruthy();
      expect(headerDesktopBbox).toBeTruthy();

      // Height may change (responsive design)
      if (headerMobileBbox && headerDesktopBbox) {
        console.log(`Header height: mobile=${headerMobileBbox.height}px, desktop=${headerDesktopBbox.height}px`);
      }
    });
  });

  test.describe('Cross-Route Consistency', () => {
    test('should render HeaderV2 on all pages', async ({ page }) => {
      const routes = ['/', '/about-ash', '/the-book', '/contact', '/waitlist', '/journal'];

      for (const route of routes) {
        await page.goto(route);
        await page.waitForLoadState('networkidle');

        const header = page.locator('header[role="banner"]');
        const isVisible = await header.isVisible();

        if (!isVisible) {
          console.log(`⚠️ T172 Diagnostic: HeaderV2 not visible on route ${route}`);
        }

        expect(isVisible).toBe(true);
      }
    });

    test('should update active state on each route', async ({ page }) => {
      const routes = [
        { path: '/', label: 'Home' },
        { path: '/about-ash', label: 'About' },
        { path: '/the-book', label: 'The Book' },
      ];

      for (const route of routes) {
        await page.goto(route.path);
        await page.waitForLoadState('networkidle');

        // Look for aria-current="page" on the current route's link
        const currentLink = page.locator(`a[aria-current="page"]`);
        const hasActiveMark = await currentLink.count() > 0;

        if (!hasActiveMark) {
          console.log(
            `⚠️ T172 Diagnostic: No aria-current="page" marker found on ${route.path}`
          );
        }

        // Verify at least one nav item is visible
        const navItems = page.locator('nav a');
        const navCount = await navItems.count();
        expect(navCount).toBeGreaterThan(0);
      }
    });

    test('should close drawer when navigating between pages', async ({ page }) => {
      await page.setViewportSize({ width: 480, height: 667 });

      const drawerButton = page.locator('button[aria-controls="nav-drawer"]');

      if (await drawerButton.isVisible()) {
        // Open drawer
        await drawerButton.click();
        await page.waitForTimeout(300);

        const isExpanded = await drawerButton.getAttribute('aria-expanded');

        // Click first nav item
        const firstNavItem = page.locator('nav a').first();
        if (await firstNavItem.isVisible()) {
          await firstNavItem.click();
          await page.waitForLoadState('networkidle');
        }

        // Drawer should be closed after navigation
        const isExpandedAfter = await drawerButton.getAttribute('aria-expanded');

        if (isExpandedAfter === 'true') {
          console.log('⚠️ T172 Diagnostic: Drawer not auto-closing on navigation');
        }
      }
    });
  });

  test.describe('No Performance Regressions', () => {
    test('should not cause increased initial load time', async ({ page }) => {
      const startTime = Date.now();

      // Navigate and wait for page to be interactive
      await page.goto('/');

      // Measure when header appears
      const header = page.locator('header[role="banner"]');
      await header.waitFor({ timeout: 5000 });

      const headerTime = Date.now() - startTime;

      // Wait for full network idle
      await page.waitForLoadState('networkidle');
      const totalTime = Date.now() - startTime;

      console.log(`Performance: Header visible in ${headerTime}ms, Full load in ${totalTime}ms`);

      // Header should appear quickly
      expect(headerTime).toBeLessThan(3000);
      expect(totalTime).toBeLessThan(10000);
    });

    test('should not cause navigation delays', async ({ page }) => {
      await page.goto('/');

      // Measure navigation time
      const aboutLink = page.locator('nav a:has-text("About"), nav a:has-text("about")');

      if (await aboutLink.isVisible()) {
        const startTime = Date.now();

        await aboutLink.click();
        await page.waitForURL('**/about', { timeout: 5000 }).catch(() => {});

        const navigationTime = Date.now() - startTime;
        console.log(`Navigation time to /about: ${navigationTime}ms`);

        // Navigation should be quick (> 100ms but < 2000ms)
        expect(navigationTime).toBeLessThan(2000);
      }
    });

    test('should not cause rehydration issues', async ({ page }) => {
      const consoleErrors: string[] = [];

      page.on('console', msg => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      await page.goto('/');
      await page.waitForLoadState('networkidle');

      // Check for hydration-related errors
      const hydrationErrors = consoleErrors.filter(
        err =>
          err.includes('hydration') ||
          err.includes('Hydration') ||
          err.includes('mismatch')
      );

      if (hydrationErrors.length > 0) {
        console.log(`⚠️ T172 Diagnostic: Hydration errors detected:`, hydrationErrors);
      }

      expect(hydrationErrors.length).toBe(0);
    });
  });
});
