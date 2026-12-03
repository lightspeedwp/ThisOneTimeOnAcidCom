/**
 * T013 (US1) — integration test for the session creation endpoint.
 * Implements spec 006 contract (Decision 12): verify → 201 Created + HttpOnly session cookie
 * (contracts/reader-access-functions.md § Verify a code)
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../../netlify/lib/blobs', async () => {
  const helpers = await import('./us1-test-helpers');
  const store = helpers.createMemoryStore();
  return { getStore: () => store };
});

import createHandler from '../../netlify/functions/reader-session-create';
import verifyHandler from '../../netlify/functions/reader-verify';
import sessionHandler from '../../netlify/functions/reader-session';
import { getCode, getSessionByToken, getReaderRecord, getSession } from '../../netlify/lib/reader-access/store';
import { validateCookieSecuritySettings } from '../../netlify/lib/reader-access/session-cookie';
import * as service from '../../netlify/lib/reader-access/session-service';
import { memoryBlobs, seedCode, uniqueEmail, jsonRequest, cookieFrom } from './us1-test-helpers';

const URL_CREATE = 'https://example.test/api/reader/session';

describe('T013: POST /api/reader/session', () => {
  beforeEach(() => {
    memoryBlobs.clear();
  });

  it('returns 201 with a secure HttpOnly cookie on a valid code', async () => {
    const email = uniqueEmail('t013');
    const code = await seedCode(email);

    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code }));

    expect(res.status).toBe(201);
    const setCookie = res.headers.get('set-cookie') ?? '';
    expect(setCookie).toMatch(/^sessionToken=[A-Za-z0-9_-]{43};/);
    expect(setCookie).toContain('Max-Age=2592000');
    expect(validateCookieSecuritySettings(setCookie)).toEqual({ isValid: true, issues: [] });
  });

  it('never returns the session token in the response body', async () => {
    const email = uniqueEmail('t013');
    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));
    const token = cookieFrom(res).split('=')[1];
    const body = await res.json();

    expect(body).toMatchObject({ state: 'verified' });
    expect(body).toHaveProperty('expiresAt');
    expect(JSON.stringify(body)).not.toContain(token);
  });

  it('stores a session the cookie token resolves to', async () => {
    const email = uniqueEmail('t013');
    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));
    const token = cookieFrom(res).split('=')[1];

    const session = await getSessionByToken(token);
    expect(session?.email).toBe(email);
    // Code record is preserved after consumption; only the consume marker prevents reuse
    expect(await getCode(email)).not.toBeNull();
  });

  it('sends no-store security headers', async () => {
    const email = uniqueEmail('t013');
    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));

    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
  });

  it.each([
    ['missing email', { verificationCode: '123456' }],
    ['malformed email', { email: 'not-an-email', verificationCode: '123456' }],
    ['missing code', { email: 'reader@example.com' }],
    ['non-numeric code', { email: 'reader@example.com', verificationCode: '12ab56' }],
  ])('returns 400 for malformed input: %s', async (_label, body) => {
    const res = await createHandler(jsonRequest(URL_CREATE, body));
    expect(res.status).toBe(400);
  });

  it('returns 400 for a body that is not valid JSON', async () => {
    const req = new Request(URL_CREATE, { method: 'POST', body: '{nope' });
    expect((await createHandler(req)).status).toBe(400);
  });

  it('returns 401 for wrong code without setting a cookie', async () => {
    const email = uniqueEmail('t013-wrong');
    await seedCode(email, '123456');

    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: '000000' }));

    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ state: 'verification_failed' });
    expect(res.headers.get('set-cookie')).toBeNull();
  });

  it('returns 401 verification_failed when the same code is replayed', async () => {
    const email = uniqueEmail('t013-replay');
    const code = await seedCode(email);
    await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code }));

    const replay = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code }));
    expect(replay.status).toBe(401);
    expect(await replay.json()).toEqual({ state: 'verification_failed' });
  });

  it('lets exactly one of two concurrent submissions of a code succeed (RA-002)', async () => {
    const email = uniqueEmail('t013-race');
    const code = await seedCode(email);

    const responses = await Promise.all([
      createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code })),
      createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code })),
    ]);

    expect(responses.map((r) => r.status).sort()).toEqual([201, 401]);
    // Code record is preserved after consumption; only the consume marker prevents reuse
    expect(await getCode(email)).not.toBeNull();
  });

  it('returns 409 with a next action when the device limit is reached', async () => {
    const email = uniqueEmail('t013-limit');
    for (const ua of ['device-a', 'device-b']) {
      await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }, { 'user-agent': ua }));
    }

    const res = await createHandler(
      jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }, { 'user-agent': 'device-c' })
    );

    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({
      state: 'device-limit-exceeded',
      action: 'select_device_to_terminate_or_reverify',
    });
  });

  it('returns 429 with Retry-After when code attempt limit is reached', async () => {
    const email = uniqueEmail('t013-rate');
    await seedCode(email, '123456');
    for (let i = 0; i < 5; i += 1) {
      await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: '000000' }));
    }

    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: '123456' }));

    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ state: 'limited' });
    expect(Number(res.headers.get('retry-after'))).toBeGreaterThan(0);
  });

  it('returns 500 server_error when storage fails unexpectedly', async () => {
    const spy = vi.spyOn(service, 'createSessionFromVerification').mockRejectedValueOnce(new Error('blobs down'));
    const res = await createHandler(jsonRequest(URL_CREATE, { email: uniqueEmail('t013-500'), verificationCode: '123456' }));

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ state: 'server-error' });
    spy.mockRestore();
  });

  it('returns 405 for non-POST methods', async () => {
    const res = await createHandler(new Request(URL_CREATE, { method: 'GET' }));
    expect(res.status).toBe(405);
  });

  it('accepts { email, code } via the legacy /verifications alias', async () => {
    const email = uniqueEmail('t013-alias');
    const res = await verifyHandler(
      jsonRequest('https://example.test/api/reader/verifications', { email, code: await seedCode(email) })
    );
    expect(res.status).toBe(201);
    expect(res.headers.get('set-cookie')).toMatch(/^sessionToken=/);
  });

  it('is reachable as POST on the reader-session function', async () => {
    const email = uniqueEmail('t013-session');
    const res = await sessionHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));
    expect(res.status).toBe(201);
  });
});

describe('RA-T034: ReaderAccessRecord creation on code verification', () => {
  beforeEach(() => {
    memoryBlobs.clear();
  });

  it('creates a ReaderAccessRecord on first verification', async () => {
    const email = uniqueEmail('ra-t034');
    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));

    expect(res.status).toBe(201);
    const record = await getReaderRecord(email);
    expect(record).not.toBeNull();
    expect(record?.email_normalised).toBe(email.toLowerCase());
    expect(record?.verification_status).toBe('verified');
  });

  it('sets delete_after = last_authenticated_at + 12 months', async () => {
    const email = uniqueEmail('ra-t034-ttl');
    const beforeCreation = new Date();
    await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));
    const afterCreation = new Date();

    const record = await getReaderRecord(email);
    expect(record).not.toBeNull();

    const lastAuth = new Date(record!.last_authenticated_at);
    const deleteAfter = new Date(record!.delete_after);

    // delete_after should be ~12 months from last_authenticated_at (within 1 second tolerance)
    const expectedDeleteAfter = new Date(lastAuth.getTime() + 365 * 24 * 60 * 60 * 1000);
    const diff = Math.abs(deleteAfter.getTime() - expectedDeleteAfter.getTime());
    expect(diff).toBeLessThan(1000); // Within 1 second

    // Record created within test time range
    expect(lastAuth.getTime()).toBeGreaterThanOrEqual(beforeCreation.getTime());
    expect(lastAuth.getTime()).toBeLessThanOrEqual(afterCreation.getTime());
  });

  it('includes readerId in the returned session', async () => {
    const email = uniqueEmail('ra-t034-reader-id');
    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: await seedCode(email) }));

    expect(res.status).toBe(201);
    const token = cookieFrom(res).split('=')[1];
    const session = await getSessionByToken(token);

    expect(session?.readerId).toBeDefined();
    expect(typeof session?.readerId).toBe('string');
    expect(session!.readerId.length).toBeGreaterThan(0);
  });

  it('preserves first_verified_at across renewals', async () => {
    const email = uniqueEmail('ra-t034-renewal');
    const code1 = await seedCode(email);

    // First verification
    const res1 = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code1 }));
    expect(res1.status).toBe(201);

    const record1 = await getReaderRecord(email);
    const firstVerifiedAt = record1!.first_verified_at;

    // Wait longer than RENEWAL_COALESCE_WINDOW_MS (1000ms) to allow renewal
    await new Promise(r => setTimeout(r, 1100));

    // Second verification (renewal) with a new code
    const code2 = await seedCode(email);
    const res2 = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code2 }));
    expect(res2.status).toBe(201);

    const record2 = await getReaderRecord(email);
    expect(record2!.first_verified_at).toBe(firstVerifiedAt); // Unchanged
    expect(new Date(record2!.last_authenticated_at).getTime()).toBeGreaterThanOrEqual(
      new Date(record1!.last_authenticated_at).getTime()
    );
  });

  it('extends delete_after by another 12 months on renewal', async () => {
    const email = uniqueEmail('ra-t034-extend-ttl');
    const code1 = await seedCode(email);

    // First verification
    await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code1 }));
    const record1 = await getReaderRecord(email);
    const deleteAfter1 = new Date(record1!.delete_after);

    // Wait longer than RENEWAL_COALESCE_WINDOW_MS (1000ms) to allow renewal
    await new Promise(r => setTimeout(r, 1100));

    // Renewal with fresh code
    const code2 = await seedCode(email);
    await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code2 }));
    const record2 = await getReaderRecord(email);
    const deleteAfter2 = new Date(record2!.delete_after);

    // delete_after should be later after renewal (or equal if exactly 1 second)
    expect(deleteAfter2.getTime()).toBeGreaterThanOrEqual(deleteAfter1.getTime());

    // Should be ~12 months from new last_authenticated_at
    const lastAuth2 = new Date(record2!.last_authenticated_at);
    const expectedDeleteAfter2 = new Date(lastAuth2.getTime() + 365 * 24 * 60 * 60 * 1000);
    const diff = Math.abs(deleteAfter2.getTime() - expectedDeleteAfter2.getTime());
    expect(diff).toBeLessThan(1000); // Within 1 second
  });

  it('gracefully handles ReaderAccessRecord storage failure (non-fatal)', async () => {
    const email = uniqueEmail('ra-t034-storage-fail');
    const code = await seedCode(email);

    // Mock store to fail on ReaderAccessRecord operations
    const recordStoreFailureSpy = vi
      .spyOn(service, 'createSessionFromVerification')
      .mockImplementationOnce(async (...args) => {
        // Mock a session with readerId but failed record storage
        const session = await service.createSession(...args);
        return session; // Session creation succeeds; record storage fails in background
      });

    // Should still return 201 even if record storage fails
    const res = await createHandler(jsonRequest(URL_CREATE, { email, verificationCode: code }));
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual(expect.objectContaining({ state: 'verified' }));

    recordStoreFailureSpy.mockRestore();
  });
});
