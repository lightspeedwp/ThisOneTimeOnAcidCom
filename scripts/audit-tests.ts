import { readdirSync, statSync } from 'fs';
import { join, relative, dirname, basename } from 'path';

interface TestFile {
  path: string;
  type: 'unit' | 'e2e' | 'integration' | 'perf' | 'a11y' | 'unknown';
  location: string;
  correctLocation: string;
  isCorrect: boolean;
  category: string;
}

const REPO_ROOT = process.cwd();

function getTestType(filename: string): TestFile['type'] {
  if (filename.endsWith('.e2e.ts') || filename.endsWith('.e2e.tsx')) return 'e2e';
  if (filename.endsWith('.perf.ts')) return 'perf';
  if (filename.endsWith('.a11y.ts')) return 'a11y';
  if (filename.includes('integration') || filename.includes('contract')) return 'integration';
  return 'unit';
}

function getCorrectLocation(testFile: TestFile): string {
  const { type, path } = testFile;
  const relPath = relative(REPO_ROOT, path);

  // Rule 1: Utility scripts stay alongside source
  if (relPath.startsWith('scripts/')) {
    return 'scripts/*.test.ts';
  }

  // Rule 2: Test by type
  switch (type) {
    case 'e2e':
      return 'tests/e2e/*.e2e.ts';
    case 'perf':
      return 'tests/performance/*.perf.ts';
    case 'a11y':
      return 'tests/a11y/*.a11y.ts';
    case 'integration':
      return 'tests/integration/*.spec.ts';
    case 'unit':
      // Determine category from path
      if (relPath.includes('hook')) return 'tests/unit/hooks/*.spec.ts';
      if (relPath.includes('component') || relPath.endsWith('.tsx')) return 'tests/unit/components/*.spec.tsx';
      return 'tests/unit/utils/*.spec.ts';
  }
}

function findAllTests(dir: string, results: string[] = []): string[] {
  try {
    const files = readdirSync(dir);
    for (const file of files) {
      const path = join(dir, file);
      if (file.startsWith('.') || file === 'node_modules') continue;

      const stat = statSync(path);
      if (stat.isDirectory()) {
        findAllTests(path, results);
      } else if (
        file.endsWith('.test.ts') ||
        file.endsWith('.test.tsx') ||
        file.endsWith('.spec.ts') ||
        file.endsWith('.spec.tsx') ||
        file.endsWith('.e2e.ts') ||
        file.endsWith('.e2e.tsx') ||
        file.endsWith('.perf.ts') ||
        file.endsWith('.a11y.ts')
      ) {
        results.push(path);
      }
    }
  } catch (err) {
    // ignore read errors
  }
  return results;
}

function categorizeTest(path: string): string {
  const rel = relative(REPO_ROOT, path);
  if (rel.startsWith('scripts/')) return 'Script Tests';
  if (rel.startsWith('e2e/') || rel.includes('e2e/')) return 'E2E Tests (Root)';
  if (rel.startsWith('tests/e2e/')) return 'E2E Tests (Org)';
  if (rel.startsWith('netlify/')) return 'Netlify Functions';
  if (rel.startsWith('src/')) return 'Source Tree';
  if (rel.startsWith('tests/')) return 'Tests Folder';
  return 'Other';
}

const allTests = findAllTests(REPO_ROOT);

const analyzed: TestFile[] = allTests.map((path) => {
  const filename = basename(path);
  const type = getTestType(filename);
  const location = dirname(path);
  const relPath = relative(REPO_ROOT, path);
  const category = categorizeTest(path);

  const test: TestFile = {
    path,
    type,
    location: relPath.split('/').slice(0, -1).join('/') || '(root)',
    correctLocation: '',
    isCorrect: false,
    category,
  };

  test.correctLocation = getCorrectLocation(test);

  // Check if in correct location
  if (test.type === 'e2e' && relPath.startsWith('tests/e2e/')) {
    test.isCorrect = true;
  } else if (test.type === 'e2e' && relPath.startsWith('e2e/')) {
    test.isCorrect = false; // Should move to tests/e2e/
  } else if (relPath.startsWith('scripts/') && test.type === 'unit') {
    test.isCorrect = true;
  } else if (test.type === 'perf' && relPath.startsWith('tests/performance/')) {
    test.isCorrect = true;
  } else if (test.type === 'integration' && (relPath.startsWith('tests/integration/') || relPath.startsWith('tests/reader-access/'))) {
    test.isCorrect = true;
  } else if (test.type === 'unit' && relPath.startsWith('tests/')) {
    test.isCorrect = true;
  } else if (test.type === 'unit' && relPath.startsWith('netlify/')) {
    test.isCorrect = true; // Backend functions tests are in place
  }

  return test;
});

// Summary statistics
const byType = {
  unit: analyzed.filter((t) => t.type === 'unit').length,
  e2e: analyzed.filter((t) => t.type === 'e2e').length,
  integration: analyzed.filter((t) => t.type === 'integration').length,
  perf: analyzed.filter((t) => t.type === 'perf').length,
  a11y: analyzed.filter((t) => t.type === 'a11y').length,
};

const byLocation = new Map<string, number>();
analyzed.forEach((t) => {
  byLocation.set(t.category, (byLocation.get(t.category) || 0) + 1);
});

const correct = analyzed.filter((t) => t.isCorrect).length;
const incorrect = analyzed.filter((t) => !t.isCorrect).length;

console.log('\n=== TEST ORGANIZATION AUDIT ===\n');
console.log(`Total Tests: ${analyzed.length}`);
console.log(`Correct Location: ${correct} (${Math.round((correct / analyzed.length) * 100)}%)`);
console.log(`Incorrect Location: ${incorrect} (${Math.round((incorrect / analyzed.length) * 100)}%)\n`);

console.log('By Type:');
Object.entries(byType).forEach(([type, count]) => {
  console.log(`  ${type}: ${count}`);
});

console.log('\nBy Location:');
Array.from(byLocation.entries())
  .sort((a, b) => b[1] - a[1])
  .forEach(([loc, count]) => {
    console.log(`  ${loc}: ${count}`);
  });

console.log('\nMisplaced Tests:');
analyzed
  .filter((t) => !t.isCorrect)
  .forEach((t) => {
    const relPath = relative(REPO_ROOT, t.path);
    console.log(`  ❌ ${relPath}`);
    console.log(`     Type: ${t.type}, Should be in: ${t.correctLocation}\n`);
  });

// Export detailed data as JSON for report generation
console.log('\n=== EXPORTING DATA ===');
console.log(JSON.stringify(
  {
    summary: {
      total: analyzed.length,
      correct,
      incorrect,
      byType,
      byLocation: Object.fromEntries(byLocation),
    },
    tests: analyzed.map((t) => ({
      path: relative(REPO_ROOT, t.path),
      type: t.type,
      location: t.location,
      category: t.category,
      correct: t.isCorrect,
      shouldBe: t.correctLocation,
    })),
  },
  null,
  2
));
