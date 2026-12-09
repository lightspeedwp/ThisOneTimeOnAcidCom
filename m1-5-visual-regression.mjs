import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const LOCAL_URL = 'http://localhost:5173';
const breakpoints = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 667 },
];

(async () => {
  const browser = await chromium.launch({ 
    executablePath: '/opt/pw-browsers/chromium',
    headless: true 
  });
  
  const outputDir = './audit-screenshots/m1-5-local-build';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  for (const bp of breakpoints) {
    console.log(`📸 Capturing local ${bp.name}...`);
    const page = await browser.newPage({ viewport: { width: bp.width, height: bp.height } });
    
    try {
      await page.goto(LOCAL_URL, { waitUntil: 'networkidle' });
      
      const screenshotPath = path.join(outputDir, `${bp.name}-local.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`✅ Saved ${screenshotPath}`);
    } catch (err) {
      console.error(`❌ Error on ${bp.name}:`, err.message);
    }
    
    await page.close();
  }
  
  await browser.close();
  console.log('\n✅ Local screenshots captured');
  console.log('Compare: audit-screenshots/desktop-full.png (live) vs. audit-screenshots/m1-5-local-build/desktop-local.png (local SCSS)');
})();
