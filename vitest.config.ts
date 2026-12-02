import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    singleThread: true,
    include: [
      '**/scripts/**/*.test.{ts,js}',
      '**/tests/**/*.test.{ts,js}',
      '**/*.test.{ts,js}',
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['scripts/**/*.{ts,js}', 'src/app/admin/**/*.{ts,tsx}'],
      exclude: ['node_modules/', '**/*.test.{ts,js}', '**/*.module.css'],
    },
    testTimeout: 10000,
    // Use node environment by default
    environment: 'node',
    // Use jsdom for admin/browser-specific tests only
    environmentMatchGlobs: [
      ['src/app/admin/**/*.test.{ts,tsx}', 'jsdom'],
    ],
  },
});
