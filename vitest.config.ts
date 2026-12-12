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
            '**/tests/unit/**/*.test.{ts,js}',
            '**/tests/unit/**/*.spec.{ts,js}',
            '**/tests/integration/**/*.contract.test.ts',
            '**/tests/integration/**/useAssetUpload.spec.ts',
            '**/*.test.{ts,js}',
            '**/*.spec.{ts,js}',
          ],
          exclude: [
            'node_modules/**',
            'dist/**',
            '**/tests/e2e/**',
            '**/tests/integration/**',
            '**/tests/unit/**/header-v2.spec.ts',
            '**/tests/unit/**/responsive-design.spec.ts',
          ],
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
          include: [
            'src/**/*.test.tsx',
            'src/**/*.spec.tsx',
            'tests/unit/**/*.test.tsx',
            'tests/unit/**/*.spec.tsx',
            'tests/integration/**/useAssetUpload.spec.ts',
          ],
          exclude: ['node_modules/**', 'dist/**', '**/tests/e2e/**', '**/tests/integration/**'],
        },
      },
    ],
  },
});
