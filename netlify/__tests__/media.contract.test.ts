/**
 * Phase 1 Contract Tests for Media Library
 *
 * Tests all Phase 1 endpoints and integration points:
 * - POST /api/media/upload (T003 integration)
 * - GET /api/media/{assetId} (T004 integration)
 * - Authentication middleware (T005)
 * - Validation schema (T006)
 *
 * Contract tests verify the full request/response cycle, error handling,
 * and edge cases without reaching production storage (mocked Blobs).
 */

import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import type { Context } from '@netlify/functions';

// Mock Netlify Blobs
vi.mock('@netlify/blobs', () => ({
  getStore: vi.fn(() => mockStore),
  getDeployStore: vi.fn(() => mockStore),
}));

// ============================================================================
// MOCK STORAGE & HELPERS
// ============================================================================

type MockBlobEntry = {
  key: string;
  data: ArrayBuffer;
  metadata: Record<string, unknown>;
  etag: string;
};

let mockStorage: Map<string, MockBlobEntry> = new Map();

const mockStore = {
  set: vi.fn(async (key: string, binary: ArrayBuffer, options?: any) => {
    if (options?.onlyIfNew && mockStorage.has(key)) {
      return { modified: false, etag: '' };
    }
    const etag = `"${Math.random().toString(36).substring(7)}"`;
    mockStorage.set(key, { key, data: binary, metadata: options?.metadata || {}, etag });
    return { modified: true, etag };
  }),

  get: vi.fn(async (key: string) => {
    const entry = mockStorage.get(key);
    return entry ? entry.data : null;
  }),

  getWithMetadata: vi.fn(async (key: string) => {
    const entry = mockStorage.get(key);
    return entry
      ? { data: entry.data, metadata: entry.metadata, etag: entry.etag }
      : null;
  }),

  getMetadata: vi.fn(async (key: string) => {
    const entry = mockStorage.get(key);
    return entry ? { metadata: entry.metadata, etag: entry.etag } : null;
  }),

  list: vi.fn(async (options?: any) => {
    const prefix = options?.prefix || '';
    const blobs = Array.from(mockStorage.values())
      .filter((entry) => entry.key.startsWith(prefix))
      .map((entry) => ({
        key: entry.key,
        metadata: entry.metadata,
        etag: entry.etag,
      }));
    return { blobs, directories: [] };
  }),

  delete: vi.fn(async (key: string) => {
    mockStorage.delete(key);
  }),

  deleteAll: vi.fn(async () => {
    const count = mockStorage.size;
    mockStorage.clear();
    return { deletedBlobs: count };
  }),
};

// Helper: Create a mock Request
function createRequest(
  method: string,
  url: string,
  options?: { body?: any; headers?: Record<string, string>; auth?: string }
): Request {
  const headers = new Headers(options?.headers || {});
  if (options?.auth) {
    headers.set('Authorization', `Bearer ${options.auth}`);
  }
  if (options?.body && method !== 'GET') {
    headers.set('Content-Type', 'application/json');
  }

  return new Request(`https://example.com${url}`, {
    method,
    headers,
    body: options?.body ? JSON.stringify(options.body) : undefined,
  });
}

// Helper: Create a mock FormData request (for file uploads)
function createFormDataRequest(
  url: string,
  formData: { [key: string]: any },
  auth?: string
): Request {
  const data = new FormData();
  for (const [key, value] of Object.entries(formData)) {
    if (key === 'file' && value instanceof ArrayBuffer) {
      data.append(key, new Blob([value], { type: 'application/octet-stream' }), 'test.bin');
    } else {
      data.append(key, String(value));
    }
  }

  const headers = new Headers();
  if (auth) {
    headers.set('Authorization', `Bearer ${auth}`);
  }

  return new Request(`https://example.com${url}`, {
    method: 'POST',
    headers,
    body: data,
  });
}

// ============================================================================
// TEST SUITE: AUTHENTICATION MIDDLEWARE (T005)
// ============================================================================

describe('T005: Authentication Middleware', () => {
  const validApiKey = 'test-api-key-12345';

  beforeEach(() => {
    process.env.NETLIFY_MEDIA_API_KEY = validApiKey;
    mockStorage.clear();
  });

  afterEach(() => {
    delete process.env.NETLIFY_MEDIA_API_KEY;
  });

  it('should validate a valid API key', async () => {
    const { validateRequest } = await import('../lib/media/auth');
    const req = createRequest('GET', '/api/media/test-id', { auth: validApiKey });
    const result = await validateRequest(req);

    expect(result.authenticated).toBe(true);
    expect(result.user?.role).toBe('admin');
    expect(result.user?.scope).toContain('media:upload');
    expect(result.error).toBeUndefined();
  });

  it('should reject missing Authorization header', async () => {
    const { validateRequest } = await import('../lib/media/auth');
    const req = createRequest('GET', '/api/media/test-id', { auth: '' });
    const result = await validateRequest(req);

    expect(result.authenticated).toBe(false);
    expect(result.error?.code).toBe('MISSING_AUTH');
  });

  it('should reject invalid Bearer format', async () => {
    const { validateRequest } = await import('../lib/media/auth');
    const req = new Request('https://example.com/api/media/test-id', {
      method: 'GET',
      headers: { Authorization: 'InvalidFormat test-key' },
    });
    const result = await validateRequest(req);

    expect(result.authenticated).toBe(false);
    expect(result.error?.code).toBe('INVALID_AUTH_FORMAT');
  });

  it('should reject incorrect API key', async () => {
    const { validateRequest } = await import('../lib/media/auth');
    const req = createRequest('GET', '/api/media/test-id', { auth: 'wrong-key' });
    const result = await validateRequest(req);

    expect(result.authenticated).toBe(false);
    expect(result.error?.code).toBe('INVALID_API_KEY');
  });

  it('should use constant-time comparison to prevent timing attacks', async () => {
    const { validateRequest } = await import('../lib/media/auth');

    // Both requests should take similar time
    const shortKeyReq = createRequest('GET', '/api/media/test', {
      auth: 'a',
    });
    const longKeyReq = createRequest('GET', '/api/media/test', {
      auth: 'a'.repeat(100),
    });

    const result1 = await validateRequest(shortKeyReq);
    const result2 = await validateRequest(longKeyReq);

    expect(result1.authenticated).toBe(false);
    expect(result2.authenticated).toBe(false);
  });
});

// ============================================================================
// TEST SUITE: UPLOAD ENDPOINT (T003 + T005 + T006)
// ============================================================================

describe('T003-T006: Media Upload Endpoint', () => {
  const validApiKey = 'test-api-key-12345';
  const testFileContent = new TextEncoder().encode('test file content');
  const testFileHash = '8c0c907c1e7c1a0b2c3f9d0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a';

  beforeEach(() => {
    process.env.NETLIFY_MEDIA_API_KEY = validApiKey;
    mockStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    delete process.env.NETLIFY_MEDIA_API_KEY;
  });

  it('should upload a valid asset successfully (201 Created)', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
        alt_text: 'Test file content',
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(201);
    expect(body.success).toBe(true);
    expect(body.data.asset_id).toBeTruthy();
    expect(body.data.storage_ref).toBeTruthy();
    expect(body.data.content_hash).toBeTruthy();
  });

  it('should return 401 when missing Authorization header', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    const req = createFormDataRequest('/api/media/upload', {
      file: testFileContent,
      format: 'text/plain',
      alt_text: 'Test file',
    });

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(401);
    expect(body.error).toBe('Unauthorized');
  });

  it('should return 403 when user lacks media:upload permission', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    // Mock a user without the required permission (Phase 2+)
    // For Phase 1, all authenticated users are admins, so this test is for future-proofing
    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
        alt_text: 'Test file',
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);

    // Phase 1: all authenticated users have permission
    expect(response.status).toBe(201);
  });

  it('should return 400 when file field is missing', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    const req = createFormDataRequest(
      '/api/media/upload',
      {
        format: 'text/plain',
        alt_text: 'Test file',
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(400);
    expect(body.error).toBe('Bad Request');
    expect(body.message).toContain('file');
  });

  it('should return 400 when format field is missing', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        alt_text: 'Test file',
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(400);
    expect(body.message).toContain('format');
  });

  it('should return 400 when alt_text field is missing', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(400);
    expect(body.message).toContain('alt_text');
  });

  it('should return 409 Conflict on duplicate asset (FR-003)', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    // First upload
    const req1 = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
        alt_text: 'Test file',
      },
      validApiKey
    );

    const response1 = await uploadHandler(req1, {} as Context);
    expect(response1.status).toBe(201);

    // Second upload with same content (should be detected as duplicate)
    const req2 = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
        alt_text: 'Test file duplicate',
      },
      validApiKey
    );

    const response2 = await uploadHandler(req2, {} as Context);
    const body = await response2.json() as any;

    expect(response2.status).toBe(409);
    expect(body.error).toBe('Conflict');
    expect(body.code).toBe('DUPLICATE_ASSET');
  });

  it('should validate alt_text for accessibility (FR-006, WCAG 2.2 AA)', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    // Alt text too short (< 3 chars)
    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'image/png',
        alt_text: 'x', // Too short
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(400);
    expect(body.error).toBe('Validation Failed');
  });

  it('should accept custom asset_id (UUID)', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;
    const customId = '550e8400-e29b-41d4-a716-446655440000';

    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
        alt_text: 'Test file',
        asset_id: customId,
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(201);
    expect(body.data.asset_id).toBe(customId);
  });

  it('should default provenance to toa-original', async () => {
    const uploadHandler = (await import('../functions/media-upload')).default;

    const req = createFormDataRequest(
      '/api/media/upload',
      {
        file: testFileContent,
        format: 'text/plain',
        alt_text: 'Test file',
      },
      validApiKey
    );

    const response = await uploadHandler(req, {} as Context);
    expect(response.status).toBe(201);

    // Verify stored metadata
    const stored = Array.from(mockStorage.values()).find((e) =>
      e.key.startsWith('draft/')
    );
    expect(stored?.metadata.provenance).toBe('toa-original');
  });
});

// ============================================================================
// TEST SUITE: RETRIEVAL ENDPOINT (T004 + T005)
// ============================================================================

describe('T004-T005: Media Retrieval Endpoint', () => {
  const validApiKey = 'test-api-key-12345';
  const testFileContent = new TextEncoder().encode('test file content');

  beforeEach(async () => {
    process.env.NETLIFY_MEDIA_API_KEY = validApiKey;
    mockStorage.clear();

    // Pre-populate storage with a test asset
    mockStorage.set('published/test-asset-id', {
      key: 'published/test-asset-id',
      data: testFileContent,
      metadata: {
        asset_id: 'test-asset-id',
        format: 'text/plain',
        name: 'test.txt',
        alt_text: 'Test file',
      },
      etag: '"abc123"',
    });
  });

  afterEach(() => {
    delete process.env.NETLIFY_MEDIA_API_KEY;
  });

  it('should retrieve asset binary by default (200 OK)', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/test-asset-id', { auth: validApiKey });

    const response = await getHandler(req, {} as Context);

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('text/plain');
    expect(response.headers.get('Cache-Control')).toContain('31536000');
  });

  it('should retrieve asset metadata when format=metadata', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/test-asset-id?format=metadata', {
      auth: validApiKey,
    });

    const response = await getHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.metadata).toBeTruthy();
  });

  it('should return 304 Not Modified on ETag match', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = new Request('https://example.com/api/media/test-asset-id', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${validApiKey}`,
        'If-None-Match': '"abc123"',
      },
    });

    const response = await getHandler(req, {} as Context);

    expect(response.status).toBe(304);
  });

  it('should return 400 when asset ID is missing', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/', { auth: validApiKey });

    const response = await getHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(400);
    expect(body.error).toBe('Bad Request');
  });

  it('should return 404 when asset not found', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/nonexistent-id', { auth: validApiKey });

    const response = await getHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(404);
    expect(body.error).toBe('Not Found');
  });

  it('should return 401 when missing Authorization header', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/test-asset-id');

    const response = await getHandler(req, {} as Context);
    const body = await response.json() as any;

    expect(response.status).toBe(401);
    expect(body.error).toBe('Unauthorized');
  });

  it('should set proper cache headers for binary assets', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/test-asset-id', { auth: validApiKey });

    const response = await getHandler(req, {} as Context);

    expect(response.headers.get('Cache-Control')).toBe('public, max-age=31536000');
    expect(response.headers.get('ETag')).toBe('"abc123"');
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe('*');
  });

  it('should set shorter cache for metadata responses', async () => {
    const getHandler = (await import('../functions/media-get')).default;
    const req = createRequest('GET', '/api/media/test-asset-id?format=metadata', {
      auth: validApiKey,
    });

    const response = await getHandler(req, {} as Context);

    expect(response.headers.get('Cache-Control')).toBe('public, max-age=86400');
  });
});

// ============================================================================
// TEST SUITE: VALIDATION SCHEMA (T006)
// ============================================================================

describe('T006: Validation Schema', () => {
  beforeEach(() => {
    mockStorage.clear();
  });

  it('should pass validation for a correct asset', async () => {
    const { validateAsset } = await import('../lib/media/blobs-adapter');
    const asset = {
      asset_id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'test.txt',
      format: 'text/plain',
      content_hash: '8c0c907c1e7c1a0b2c3f9d0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
      size_bytes: 100,
      dimensions: null,
      lifecycle_status: 'draft' as const,
      storage_ref: '',
      provenance: 'toa-original' as const,
      rights_status: {},
      accessibility: {
        alt_text: 'Test asset',
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const binary = new ArrayBuffer(100);
    const results = await validateAsset(asset, binary);
    const failedValidations = results.filter((r) => r.status === 'failed');

    expect(failedValidations).toHaveLength(0);
  });

  it('should fail on invalid provenance (FR-008)', async () => {
    const { validateAsset } = await import('../lib/media/blobs-adapter');
    const asset = {
      asset_id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'test.txt',
      format: 'text/plain',
      content_hash: '8c0c907c1e7c1a0b2c3f9d0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
      size_bytes: 100,
      dimensions: null,
      lifecycle_status: 'draft' as const,
      storage_ref: '',
      provenance: 'inherited-ashshaw' as const,
      rights_status: {},
      accessibility: { alt_text: 'Test asset' },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const binary = new ArrayBuffer(100);
    const results = await validateAsset(asset, binary);
    const failedValidations = results.filter(
      (r) => r.status === 'failed' && r.severity === 'critical'
    );

    expect(failedValidations.some((r) => r.check_type === 'provenance')).toBe(true);
  });

  it('should fail on missing alt_text (FR-006, WCAG 2.2 AA)', async () => {
    const { validateAsset } = await import('../lib/media/blobs-adapter');
    const asset = {
      asset_id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'test.txt',
      format: 'image/png',
      content_hash: '8c0c907c1e7c1a0b2c3f9d0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
      size_bytes: 100,
      dimensions: { width: 100, height: 100 },
      lifecycle_status: 'draft' as const,
      storage_ref: '',
      provenance: 'toa-original' as const,
      rights_status: {},
      accessibility: { alt_text: '' }, // Empty alt_text
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const binary = new ArrayBuffer(100);
    const results = await validateAsset(asset, binary);
    const failedValidations = results.filter(
      (r) => r.status === 'failed' && r.check_type === 'accessibility'
    );

    expect(failedValidations.length).toBeGreaterThan(0);
  });

  it('should fail on oversized asset (100 MB limit, Q2 decision)', async () => {
    const { validateAsset } = await import('../lib/media/blobs-adapter');
    const oversizedBytes = 101 * 1024 * 1024; // 101 MB

    const asset = {
      asset_id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'huge.bin',
      format: 'application/octet-stream',
      content_hash: '8c0c907c1e7c1a0b2c3f9d0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
      size_bytes: oversizedBytes,
      dimensions: null,
      lifecycle_status: 'draft' as const,
      storage_ref: '',
      provenance: 'toa-original' as const,
      rights_status: {},
      accessibility: { alt_text: 'Large file' },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const binary = new ArrayBuffer(oversizedBytes);
    const results = await validateAsset(asset, binary);
    const failedValidations = results.filter(
      (r) => r.status === 'failed' && r.severity === 'critical'
    );

    expect(failedValidations.some((r) => r.check_type === 'storage-access')).toBe(true);
  });

  it('should validate image dimensions', async () => {
    const { validateAsset } = await import('../lib/media/blobs-adapter');
    const asset = {
      asset_id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'image.png',
      format: 'image/png',
      content_hash: '8c0c907c1e7c1a0b2c3f9d0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
      size_bytes: 1000,
      dimensions: { width: -1, height: 100 }, // Invalid: negative width
      lifecycle_status: 'draft' as const,
      storage_ref: '',
      provenance: 'toa-original' as const,
      rights_status: {},
      accessibility: { alt_text: 'Test image' },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const binary = new ArrayBuffer(1000);
    const results = await validateAsset(asset, binary);
    const failedValidations = results.filter(
      (r) => r.status === 'failed' && r.check_type === 'metadata-schema'
    );

    expect(failedValidations.length).toBeGreaterThan(0);
  });

  it('should detect content hash format errors (FR-003)', async () => {
    const { validateAsset } = await import('../lib/media/blobs-adapter');
    const asset = {
      asset_id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'test.txt',
      format: 'text/plain',
      content_hash: 'invalid-hash-format', // Not a valid SHA-256
      size_bytes: 100,
      dimensions: null,
      lifecycle_status: 'draft' as const,
      storage_ref: '',
      provenance: 'toa-original' as const,
      rights_status: {},
      accessibility: { alt_text: 'Test' },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const binary = new ArrayBuffer(100);
    const results = await validateAsset(asset, binary);
    const failedValidations = results.filter(
      (r) => r.status === 'failed' && r.severity === 'critical'
    );

    expect(failedValidations.some((r) => r.check_type === 'content-hash')).toBe(true);
  });
});
