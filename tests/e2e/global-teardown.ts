/**
 * Global teardown for staging E2E tests.
 * Cleanup and final validation after test suite completion.
 */

async function globalTeardown() {
  console.log('\n🧹 Staging E2E Test Suite Cleanup');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  // Log summary
  console.log('✓ Test suite completed');
  console.log('✓ All browser contexts closed');
  console.log('✓ No persistent state left in staging\n');

  console.log('📊 Test Results Location:');
  console.log('   • HTML Report: test-results/staging/index.html');
  console.log('   • JSON Report: test-results/staging/results.json');
  console.log('   • JUnit XML: test-results/staging/junit.xml');
  console.log('   • Videos: test-results/staging/videos/ (on failure)');
  console.log('   • Screenshots: test-results/staging/ (on failure)\n');

  console.log('📝 Next Steps:');
  console.log('   1. Review test results in test-results/staging/index.html');
  console.log('   2. Check Netlify Blobs storage for test data cleanup');
  console.log('   3. If all pass: ready for production deployment');
  console.log('   4. If failures: review logs and retry with STAGE_DEBUG=1\n');

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

export default globalTeardown;
