import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['scripts/**/*.{ts,js}', 'src/app/admin/**/*.{ts,tsx}'],
      exclude: ['node_modules/', '**/*.test.{ts,tsx,js}', '**/*.module.css'],
    },
    projects: [
      {
        test: {
          name: 'node',
          globals: true,
          setupFiles: ['./vitest.setup.ts'],
          environment: 'node',
          testTimeout: 10000,
          include: [
            '**/scripts/**/*.test.{ts,js}',
            '**/scripts/**/*.spec.{ts,js}',
            '**/tests/**/*.test.{ts,js}',
            '**/tests/**/*.spec.{ts,js}',
            '**/*.test.{ts,js}',
            '**/*.spec.{ts,js}',
          ],
          exclude: ['node_modules/**', 'dist/**', '**/tests/e2e/**'],
        },
      },
      {
        resolve: {
          alias: [
            { find: '@/app', replacement: path.resolve(import.meta.dirname, './src/app') },
            { find: '@', replacement: path.resolve(import.meta.dirname, './src/app') },
          ],
        },
        test: {
          name: 'jsdom',
          globals: true,
          setupFiles: ['./vitest.setup.ts'],
          environment: 'jsdom',
          css: {
            modules: {
              classNameStrategy: 'non-scoped',
            },
          },
          testTimeout: 10000,
          include: ['src/**/*.test.tsx', 'src/**/*.spec.tsx', 'tests/**/*.test.tsx', 'tests/**/*.spec.tsx'],
          exclude: ['node_modules/**', 'dist/**', '**/tests/e2e/**'],
        },
      },
    ],
  },
});
