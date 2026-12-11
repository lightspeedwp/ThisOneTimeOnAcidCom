import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'
import react from '@vitejs/plugin-react'
import { sentryVitePlugin } from '@sentry/vite-plugin'
import { netlifyHashedAssetHeaders } from './scripts/netlify-hashed-asset-headers.mjs'
import { setupApiMockMiddleware } from './vite-api-mock.ts'

const MISSING_ASSET_PREFIX = '\0figma-missing-asset:'

// Neutral placeholder used when a Figma Make asset was not exported into src/assets
const PLACEHOLDER_SVG =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<rect width="800" height="600" fill="#e5e5e5"/>' +
      '<path d="M300 400l80-100 60 70 40-50 80 80z" fill="#bdbdbd"/>' +
      '<circle cx="330" cy="240" r="30" fill="#bdbdbd"/>' +
      '</svg>'
  )

/**
 * Vite plugin that runs token resolution validation during build.
 * Generates reports on token resolution success/errors and compliance metrics.
 */
function tokenResolutionValidator() {
  let isProduction = false;

  return {
    name: 'token-resolution-validator',
    configResolved(config) {
      isProduction = config.isProduction;
    },
    async closeBundle() {
      if (!isProduction) return; // Only run in production builds

      try {
        console.log('\n🎨 Running token resolution validation...');
        execSync('npm run resolve:tokens -- --report', {
          stdio: 'inherit',
          cwd: process.cwd()
        });
        console.log('✅ Token resolution validation completed\n');
      } catch (error) {
        console.warn('⚠️ Token resolution validation failed (non-blocking)\n');
      }
    },
  };
}

/**
 * Vite plugin that resolves Figma Make asset imports (`figma:asset/*`).
 * Serves actual files from `src/assets/`; falls back to neutral placeholder SVG for missing exports.
 * Logs warnings for missing assets to help identify incomplete Figma sync.
 */
function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        const filePath = path.resolve(__dirname, 'src/assets', filename)
        if (fs.existsSync(filePath)) {
          return filePath
        }
        console.warn(`[figma-asset-resolver] Missing src/assets/${filename}, using placeholder image`)
        return MISSING_ASSET_PREFIX + filename
      }
    },
    load(id) {
      if (id.startsWith(MISSING_ASSET_PREFIX)) {
        return `export default ${JSON.stringify(PLACEHOLDER_SVG)}`
      }
    },
  }
}

// Keep environment access in the build configuration: the Make bundler cannot
// safely read import.meta.env in application modules. Expose only public values.
function sentryClientConfig() {
  var clientConfig;
  return {
    name: 'sentry-client-config',
    configResolved(config) {
      clientConfig = {
        dsn: config.env.VITE_SENTRY_DSN,
        environment: config.mode,
        tracesSampleRate: config.isProduction ? 0.2 : 1.0,
        development: !config.isProduction,
      };
    },
    resolveId(id) {
      if (id === 'virtual:sentry-config') return '\0virtual:sentry-config';
    },
    load(id) {
      if (id === '\0virtual:sentry-config') {
        return 'export var sentryConfig = ' + JSON.stringify(clientConfig) + ';';
      }
    },
  };
}

export default defineConfig({
  plugins: [
    tokenResolutionValidator(),
    figmaAssetResolver(),
    sentryClientConfig(),
    react(),
    // Emits dist/_headers with immutable caching for content-hashed assets only
    netlifyHashedAssetHeaders(),
    // Uploads source maps to Sentry so production stack traces show real
    // source, then deletes them from dist/ so they're never served publicly
    // (a Netlify edge function also denies .map requests). No-ops locally when
    // SENTRY_AUTH_TOKEN is unset.
    sentryVitePlugin({
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      authToken: process.env.SENTRY_AUTH_TOKEN,
      sourcemaps: {
        filesToDeleteAfterUpload: ['./dist/**/*.map'],
      },
    }),
  ],
  build: {
    sourcemap: 'hidden',
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Split large pages into separate chunks to reduce main bundle
          if (id.includes('SearchResultsPage')) return 'search-page';
          if (id.includes('EbookPage') && id.includes('/about/')) return 'ebook-page';
          if (id.includes('StyleGuidePage')) return 'style-guide';
          // Split React vendor to stabilize caching
          if (id.includes('node_modules/react')) return 'react-vendor';
        },
        // Optimize chunk size limits
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/app'),
    },
  },
  server: {
    middlewareMode: false,
    configureServer(server) {
      setupApiMockMiddleware(server);
    },
  },
})
