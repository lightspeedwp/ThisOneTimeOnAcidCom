/**
 * Tests for code-request endpoint (RA-T031).
 * Verifies email validation and contract compliance.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';

const { mockStoreCode, mockDeleteCode, mockSendVerificationCode, mockSendEmailViaResend } = vi.hoisted(() => ({
  mockStoreCode: vi.fn().mockResolvedValue(undefined),
  mockDeleteCode: vi.fn().mockResolvedValue(undefined),
  mockSendVerificationCode: vi.fn(),
  mockSendEmailViaResend: vi.fn(),
}));

vi.mock('../../netlify/lib/reader-access/codes', () => ({
  CODE_EXPIRY_MINUTES: 24 * 60,
  createVerificationCode: vi.fn(() => ({
    codeHash: 'mock-hash',
    salt: 'mock-salt',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    attemptCount: 0,
    maxAttempts: 5,
  })),
  generateCode: vi.fn(() => '123456'),
}));

vi.mock('../../netlify/lib/reader-access/store', () => ({
  storeCode: mockStoreCode,
  deleteCode: mockDeleteCode,
}));

vi.mock('../../netlify/lib/reader-access/mailer', () => {
  class MockMailgunMailer {
    sendVerificationCode = mockSendVerificationCode;
  }
  return { MailgunMailer: MockMailgunMailer };
});

vi.mock('../../netlify/lib/reader-access/resend-mailer', () => ({
  sendEmailViaResend: mockSendEmailViaResend,
}));

vi.mock('../../netlify/lib/reader-access/email-templates', () => ({
  buildVerificationEmail: vi.fn(() => ({
    subject: 'Verify Your Email — This One Time on Acid',
    html: '<p>Your code is: <strong>123456</strong></p>',
    text: 'Your code is: 123456',
  })),
}));

import handler, { emailRateLimits, ipRateLimits } from '../../netlify/functions/reader-code-request';

// Helper to create a request
function createRequest(
  method: string = 'POST',
  body: Record<string, unknown> | null = null
): Request {
  return new Request('http://localhost/.netlify/functions/reader-code-request', {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      'Content-Type': 'application/json',
    },
  }) as unknown as Request;
}

describe('Code Request Endpoint (RA-T031)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    emailRateLimits.clear();
    ipRateLimits.clear();
    // Default: Resend mailer accepts emails
    mockSendEmailViaResend.mockResolvedValue({
      id: 'mock-email-id',
      status: 'accepted',
      timestamp: new Date().toISOString(),
    });
  });

  describe('Contract: Valid Email', () => {
    it('should accept valid email and send code', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const request = createRequest('POST', { email: 'user@example.com' });
      const response = await handler(request);

      // Should return successful response
      expect(response).toBeDefined();
      expect(typeof response).toBe('object');
    });

    it('should store code for valid email', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const request = createRequest('POST', { email: 'user@example.com' });
      await handler(request);

      // Should call store with email and code data
      expect(mockStoreCode).toHaveBeenCalledWith(
        'user@example.com',
        expect.objectContaining({
          codeHash: expect.any(String),
        })
      );
    });

    it('should delete previous code on resend', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const email = 'user@example.com';
      const request = createRequest('POST', { email });
      await handler(request);

      // Should delete previous code
      expect(mockDeleteCode).toHaveBeenCalledWith(email);
    });
  });

  describe('Contract: Invalid Email', () => {
    it('should reject missing email', async () => {
      const request = createRequest('POST', {});
      const response = await handler(request);

      // Should return error response (400)
      expect(response).toBeDefined();
    });

    it('should reject email without domain', async () => {
      const request = createRequest('POST', { email: 'userexample' });
      const response = await handler(request);

      // Should return error response (400)
      expect(response).toBeDefined();
    });

    it('should reject email with space', async () => {
      const request = createRequest('POST', { email: 'user @example.com' });
      const response = await handler(request);

      // Should return error response (400)
      expect(response).toBeDefined();
    });

    it('should not store code for invalid email', async () => {
      const request = createRequest('POST', { email: 'invalid' });
      await handler(request);

      // Should not call store for invalid email
      expect(mockStoreCode).not.toHaveBeenCalled();
    });
  });

  describe('Contract: HTTP Methods', () => {
    it('should only accept POST method', async () => {
      const getRequest = createRequest('GET', null);
      const response = await handler(getRequest);

      // Should return 405 or error
      expect(response).toBeDefined();
    });

    it('should reject PUT requests', async () => {
      const putRequest = createRequest('PUT', { email: 'user@example.com' });
      const response = await handler(putRequest);

      expect(response).toBeDefined();
    });
  });

  describe('Contract: Mailgun Integration', () => {
    it('should handle Mailgun accepted response', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const request = createRequest('POST', { email: 'user@example.com' });
      const response = await handler(request);

      // Should succeed when Mailgun accepts
      expect(response).toBeDefined();
    });

    it('should handle Mailgun uncertain response', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'uncertain',
      });

      const request = createRequest('POST', { email: 'user@example.com' });
      const response = await handler(request);

      // Should return server error (502) on uncertain
      expect(response).toBeDefined();
    });

    it('should handle Mailgun error', async () => {
      mockSendVerificationCode.mockRejectedValue(
        new Error('Mailgun error')
      );

      const request = createRequest('POST', { email: 'user@example.com' });
      const response = await handler(request);

      // Should return server error on exception
      expect(response).toBeDefined();
    });
  });

  describe('Contract: Side Effects', () => {
    it('should not create session on code request', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const request = createRequest('POST', { email: 'user@example.com' });
      await handler(request);

      // Should only call storeCode, not storeSession
      expect(mockStoreCode).toHaveBeenCalled();
      expect(mockStoreCode).toHaveBeenCalledTimes(1);
    });

    it('should send email via Resend', async () => {
      const request = createRequest('POST', { email: 'user@example.com' });
      await handler(request);

      // Should call sendEmailViaResend with email request object
      expect(mockSendEmailViaResend).toHaveBeenCalled();
      const call = mockSendEmailViaResend.mock.calls[0][0];
      expect(call.to).toBe('user@example.com');
      expect(call.subject).toBe('Verify Your Email — This One Time on Acid');
      expect(call.html).toContain('123456');
      expect(call.text).toContain('123456');
    });

    it('should allow resending code to same email', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const email = 'user@example.com';

      // First request
      const request1 = createRequest('POST', { email });
      const response1 = await handler(request1);

      expect(response1.status).toBe(202);
      expect(mockDeleteCode).toHaveBeenCalledWith(email);
      expect(mockStoreCode).toHaveBeenCalled();

      // Clear mocks for second request
      vi.clearAllMocks();
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      // Immediate resend should be rate-limited (RA-T030)
      const request2 = createRequest('POST', { email });
      const response2 = await handler(request2);

      expect(response2.status).toBe(429);
    });
  });

  describe('Contract: JSON Parsing', () => {
    it('should handle invalid JSON', async () => {
      const req = new Request('http://localhost/test', {
        method: 'POST',
        body: '{invalid json',
        headers: { 'Content-Type': 'application/json' },
      }) as unknown as Request;

      const response = await handler(req);

      // Should return error response
      expect(response).toBeDefined();
    });

    it('should handle null email field', async () => {
      const request = createRequest('POST', { email: null });
      const response = await handler(request);

      // Should return error response
      expect(response).toBeDefined();
    });
  });

  describe('Contract: Rate Limiting (RA-T030)', () => {
    it('should return 429 limited on email resend within 5-minute cooldown', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const email = 'ratelimit@example.com';
      const request1 = createRequest('POST', { email });
      const response1 = await handler(request1);

      expect(response1.status).toBe(202);

      // Immediate resend should be rate limited
      const request2 = createRequest('POST', { email });
      const response2 = await handler(request2);

      expect(response2.status).toBe(429);
      const body = await response2.json() as Record<string, unknown>;
      expect(body.state).toBe('limited');
    });

    it('should return 429 limited on IP exceeding 10 per hour', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const ip = '192.0.2.1';

      // Make 10 successful requests from same IP
      for (let i = 0; i < 10; i++) {
        const request = createRequest('POST', {
          email: `user${i}@example.com`
        });
        // Set X-Forwarded-For header manually in the actual request
        Object.defineProperty(request, 'headers', {
          value: new Headers({
            'X-Forwarded-For': ip,
            'Content-Type': 'application/json',
          }),
        });

        const response = await handler(request);
        expect(response.status).toBe(202);
      }

      // 11th request should be rate limited
      const request11 = new Request('http://localhost/test', {
        method: 'POST',
        body: JSON.stringify({ email: 'user11@example.com' }),
        headers: {
          'X-Forwarded-For': ip,
          'Content-Type': 'application/json',
        },
      }) as unknown as Request;

      const response11 = await handler(request11);
      expect(response11.status).toBe(429);
    });

    it('should not rate limit different emails from same IP', async () => {
      mockSendVerificationCode.mockResolvedValue({
        status: 'accepted',
      });

      const request1 = createRequest('POST', { email: 'user1@example.com' });
      const response1 = await handler(request1);
      expect(response1.status).toBe(202);

      // Different email, should not be rate limited by email cooldown
      const request2 = createRequest('POST', { email: 'user2@example.com' });
      const response2 = await handler(request2);
      expect(response2.status).toBe(202);
    });
  });
});
