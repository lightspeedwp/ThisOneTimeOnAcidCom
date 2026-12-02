import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';

const execAsync = promisify(exec);

interface LighthouseResult {
  lighthouseVersion: string;
  fetchTime: string;
  scores: {
    performance: number;
    accessibility: number;
    'best-practices': number;
    seo: number;
  };
}

const ROUTES = ['/', '/the-book', '/read-the-draft', '/style-guide'];
const BASE_URL = 'http://localhost:5173';
const EXPORT_DIR = '.github/specs/004-book-website-make/exports/lighthouse-reports';

async function runLighthouse(
  url: string,
  form: 'desktop' | 'mobile',
  outputPath: string
): Promise<LighthouseResult | null> {
  const formFactor = form === 'desktop' ? '--form-factor=desktop' : '--form-factor=mobile';
  const throttle = form === 'mobile' ? '--throttle-cpu-slowdown=4' : '--throttle-cpu-slowdown=1';

  try {
    console.log(`📊 Auditing ${url} (${form})...`);
    const { stdout } = await execAsync(
      `npx lighthouse "${url}" --output=json --output-path="${outputPath}" ${formFactor} ${throttle} --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless --no-sandbox --disable-setuid-sandbox --disable-gpu" 2>&1`
    );
    console.log(`✅ ${url} (${form}) complete`);
    return JSON.parse(fs.readFileSync(outputPath, 'utf-8')).categories;
  } catch (error) {
    console.error(`❌ Failed to audit ${url} (${form}):`, error);
    return null;
  }
}

async function main() {
  // Ensure export directory exists
  if (!fs.existsSync(EXPORT_DIR)) {
    fs.mkdirSync(EXPORT_DIR, { recursive: true });
  }

  const results: Record<string, any> = {
    timestamp: new Date().toISOString(),
    baseUrl: BASE_URL,
    routes: {},
  };

  for (const route of ROUTES) {
    const url = `${BASE_URL}${route}`;
    const routeKey = route === '/' ? 'home' : route.substring(1);

    results.routes[routeKey] = {
      desktop: null,
      mobile: null,
    };

    // Desktop audit
    const desktopPath = path.join(EXPORT_DIR, `${routeKey}-desktop.json`);
    const desktopResult = await runLighthouse(url, 'desktop', desktopPath);
    if (desktopResult) {
      results.routes[routeKey].desktop = {
        performance: Math.round(desktopResult.performance.score * 100),
        accessibility: Math.round(desktopResult.accessibility.score * 100),
        'best-practices': Math.round(desktopResult['best-practices'].score * 100),
        seo: Math.round(desktopResult.seo.score * 100),
        reportPath: `lighthouse-reports/${routeKey}-desktop.json`,
      };
    }

    // Mobile audit
    const mobilePath = path.join(EXPORT_DIR, `${routeKey}-mobile.json`);
    const mobileResult = await runLighthouse(url, 'mobile', mobilePath);
    if (mobileResult) {
      results.routes[routeKey].mobile = {
        performance: Math.round(mobileResult.performance.score * 100),
        accessibility: Math.round(mobileResult.accessibility.score * 100),
        'best-practices': Math.round(mobileResult['best-practices'].score * 100),
        seo: Math.round(mobileResult.seo.score * 100),
        reportPath: `lighthouse-reports/${routeKey}-mobile.json`,
      };
    }
  }

  // Write summary report
  const summaryPath = path.join(EXPORT_DIR, 'summary.json');
  fs.writeFileSync(summaryPath, JSON.stringify(results, null, 2));

  // Print summary
  console.log('\n📋 Lighthouse Audit Summary');
  console.log('═'.repeat(60));
  for (const [route, data] of Object.entries(results.routes)) {
    console.log(`\n📄 /${route === 'home' ? '' : route}`);
    if (data.desktop) {
      console.log(`  Desktop: Performance ${data.desktop.performance} | A11y ${data.desktop.accessibility} | Best ${data.desktop['best-practices']} | SEO ${data.desktop.seo}`);
    }
    if (data.mobile) {
      console.log(`  Mobile:  Performance ${data.mobile.performance} | A11y ${data.mobile.accessibility} | Best ${data.mobile['best-practices']} | SEO ${data.mobile.seo}`);
    }
  }
  console.log('\n✅ Reports saved to', EXPORT_DIR);
}

main().catch(console.error);
