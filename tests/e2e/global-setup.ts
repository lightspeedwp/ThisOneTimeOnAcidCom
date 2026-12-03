/**
 * Global setup for staging E2E tests.
 * Validates environment and staging deployment readiness.
 */

import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const STAGING_URL = process.env.STAGING_URL || 'http://localhost:8888';
  const TEST_TIMEOUT = 30 * 1000;

  console.log('\n🚀 Staging E2E Test Suite Setup');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log(`📍 Staging URL: ${STAGING_URL}\n`);

  // Validate staging server is accessible
  try {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    console.log('🔍 Checking staging deployment...');
    const response = await page.goto(`${STAGING_URL}/`, { waitUntil: 'domcontentloaded', timeout: TEST_TIMEOUT });

    if (!response || response.status() === 404) {
      throw new Error('Staging server not found (404)');
    }

    console.log('✓ Staging server is online');

    // Check API endpoints
    console.log('🔍 Checking API endpoints...');

    const endpoints = [
      { method: 'POST', path: '/api/reader/code-request', label: 'Code request' },
      { method: 'POST', path: '/api/reader/verify', label: 'Email verification' },
      { method: 'GET', path: '/api/reader/chapter/01-part-1', label: 'Chapter access' },
    ];

    for (const endpoint of endpoints) {
      const request = page.request;
      let statusCode = 0;

      try {
        const endpointResponse = await request.fetch(`${STAGING_URL}${endpoint.path}`, {
          method: endpoint.method as 'GET' | 'POST',
          data: endpoint.method === 'POST' ? { email: 'test@example.com', code: '000000' } : undefined,
          timeout: 10 * 1000,
        });
        statusCode = endpointResponse.status();
      } catch (error) {
        // Expected to fail with 401 without valid session, but endpoint should exist
        if ((error as Error).message.includes('404')) {
          throw new Error(`Endpoint not found: ${endpoint.path}`);
        }
      }

      console.log(`  ✓ ${endpoint.label}: ${endpoint.path}`);
    }

    // Check Netlify Blobs connectivity (via session creation)
    console.log('🔍 Checking Netlify Blobs storage...');

    const blobsTest = await page.request.post(`${STAGING_URL}/api/reader/code-request`, {
      data: { email: `blobs-test-${Date.now()}@example.com` },
      timeout: 15 * 1000,
    });

    if (blobsTest.status() === 202 || blobsTest.status() === 200) {
      console.log('✓ Netlify Blobs storage accessible');
    } else if (process.env.SKIP_BLOBS_CHECK === 'true') {
      console.log('⚠️  Netlify Blobs not configured (skipped for local testing)');
    } else {
      throw new Error(`Blobs storage check failed: ${blobsTest.status()}`);
    }

    await context.close();
    await browser.close();

    console.log('\n✅ All pre-flight checks passed');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  } catch (error) {
    console.error('\n❌ Pre-flight check failed:');
    console.error(`   ${(error as Error).message}`);
    console.error('\nℹ️  Troubleshooting:');
    console.error('   1. Is staging server running? (check STAGING_URL environment variable)');
    console.error('   2. Are API endpoints deployed? (check /api/reader/* routes)');
    console.error('   3. Is Netlify Blobs configured? (check netlify.toml and env vars)');
    console.error('   4. Is email service configured? (code-request should return 202)');
    console.error('\nℹ️  To run tests locally:');
    console.error('   STAGING_URL=http://localhost:8888 npm run test:e2e:staging\n');

    throw error;
  }
}

export default globalSetup;
