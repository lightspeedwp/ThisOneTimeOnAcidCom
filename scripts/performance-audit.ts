import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

interface PerformanceMetrics {
  url: string;
  device: 'desktop' | 'mobile';
  metrics: {
    navigationTiming?: any;
    resourceTiming?: any;
    coreWebVitals?: {
      lcp?: number;
      fid?: number;
      cls?: number;
    };
    pageSize: {
      html: number;
      css: number;
      js: number;
      images: number;
      total: number;
    };
  };
  timestamp: string;
}

const ROUTES = ['/', '/the-book', '/read-the-draft', '/style-guide'];
const BASE_URL = 'http://localhost:5173';
const EXPORT_DIR = '.github/specs/004-book-website-make/exports/lighthouse-reports';

async function auditPage(
  browser: any,
  url: string,
  device: 'desktop' | 'mobile'
): Promise<PerformanceMetrics | null> {
  let page;
  try {
    const context = await browser.newContext({
      viewport: device === 'desktop' ? { width: 1280, height: 720 } : { width: 375, height: 667 },
      isMobile: device === 'mobile',
    });

    page = await context.newPage();

    // Collect performance metrics
    const metrics: PerformanceMetrics = {
      url,
      device,
      metrics: {
        pageSize: { html: 0, css: 0, js: 0, images: 0, total: 0 },
      },
      timestamp: new Date().toISOString(),
    };

    // Track resource sizes
    page.on('response', (response) => {
      const size = response.headers()['content-length'] || 0;
      const contentType = response.headers()['content-type'] || '';

      if (contentType.includes('text/html')) {
        metrics.metrics.pageSize.html += parseInt(size, 10);
      } else if (contentType.includes('css')) {
        metrics.metrics.pageSize.css += parseInt(size, 10);
      } else if (contentType.includes('javascript')) {
        metrics.metrics.pageSize.js += parseInt(size, 10);
      } else if (contentType.includes('image')) {
        metrics.metrics.pageSize.images += parseInt(size, 10);
      }
    });

    console.log(`📊 Auditing ${url} (${device})...`);
    await page.goto(url, { waitUntil: 'networkidle' });

    // Get navigation timing
    metrics.metrics.navigationTiming = await page.evaluate(() => {
      const timing = performance.timing;
      return {
        dns: timing.domainLookupEnd - timing.domainLookupStart,
        tcp: timing.connectEnd - timing.connectStart,
        ttfb: timing.responseStart - timing.navigationStart,
        domContentLoaded: timing.domContentLoadedEventEnd - timing.navigationStart,
        load: timing.loadEventEnd - timing.navigationStart,
      };
    });

    // Get page size total
    const pageContent = await page.content();
    metrics.metrics.pageSize.total =
      metrics.metrics.pageSize.html + metrics.metrics.pageSize.css + metrics.metrics.pageSize.js + metrics.metrics.pageSize.images;

    console.log(`✅ ${url} (${device}) — ${(metrics.metrics.pageSize.total / 1024).toFixed(2)}KB`);

    await context.close();
    return metrics;
  } catch (error) {
    console.error(`❌ Failed to audit ${url} (${device}):`, error);
    return null;
  } finally {
    if (page) {
      await page.close();
    }
  }
}

async function main() {
  if (!fs.existsSync(EXPORT_DIR)) {
    fs.mkdirSync(EXPORT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const results: Record<string, any> = {
    timestamp: new Date().toISOString(),
    baseUrl: BASE_URL,
    routes: {},
  };

  for (const route of ROUTES) {
    const url = `${BASE_URL}${route}`;
    const routeKey = route === '/' ? 'home' : route.substring(1);

    results.routes[routeKey] = { desktop: null, mobile: null };

    // Desktop
    const desktopMetrics = await auditPage(browser, url, 'desktop');
    if (desktopMetrics) {
      results.routes[routeKey].desktop = desktopMetrics;
    }

    // Mobile
    const mobileMetrics = await auditPage(browser, url, 'mobile');
    if (mobileMetrics) {
      results.routes[routeKey].mobile = mobileMetrics;
    }
  }

  await browser.close();

  // Write summary
  const summaryPath = path.join(EXPORT_DIR, 'performance-baseline.json');
  fs.writeFileSync(summaryPath, JSON.stringify(results, null, 2));

  // Print summary
  console.log('\n📋 Performance Baseline Summary');
  console.log('═'.repeat(70));
  for (const [route, data] of Object.entries(results.routes)) {
    console.log(`\n📄 /${route === 'home' ? '' : route}`);
    if (data.desktop) {
      const size = (data.desktop.metrics.pageSize.total / 1024).toFixed(1);
      const lcp = (data.desktop.metrics.navigationTiming?.load || 0).toFixed(0);
      console.log(`  Desktop: ${size}KB | Load: ${lcp}ms`);
    }
    if (data.mobile) {
      const size = (data.mobile.metrics.pageSize.total / 1024).toFixed(1);
      const lcp = (data.mobile.metrics.navigationTiming?.load || 0).toFixed(0);
      console.log(`  Mobile:  ${size}KB | Load: ${lcp}ms`);
    }
  }
  console.log('\n✅ Reports saved to', EXPORT_DIR);
}

main().catch(console.error);
