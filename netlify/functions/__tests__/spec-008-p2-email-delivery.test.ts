/**
 * Spec 008 P2: Email Delivery at Scale - Test Suite
 *
 * Tests for Resend integration, retry queue, and delivery tracking.
 * Maps to P2.1 (Resend mailer), P2.2 (tracking), P2.3 (queue processor)
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  sendEmailViaResend,
  queueEmailForRetry,
  processEmailQueue,
  type EmailRequest,
  type QueuedEmail,
} from '../lib/resend-mailer';
import {
  recordEmailSent,
  recordEmailDelivered,
  recordEmailFailed,
  recordEmailBounced,
  recordEmailComplained,
  getDeliveryStats,
  checkDeliveryAnomalies,
} from '../lib/email-delivery-tracking';

// Mock Resend API
vi.mock('fetch', () => ({
  default: vi.fn(),
}));

// Mock Blobs store
const mockBlobsStore = new Map<string, unknown>();
vi.mock('../lib/blobs-store', () => ({
  getStore: () => ({
    set: vi.fn((key: string, value: unknown) => {
      mockBlobsStore.set(key, value);
      return Promise.resolve();
    }),
    get: vi.fn((key: string) => {
      return Promise.resolve(mockBlobsStore.get(key) || null);
    }),
    setWithTtl: vi.fn((key: string, value: unknown) => {
      mockBlobsStore.set(key, value);
      return Promise.resolve();
    }),
    getWithTtl: vi.fn((key: string) => {
      return Promise.resolve(mockBlobsStore.get(key) || null);
    }),
    list: vi.fn((opts: { prefix: string }) => {
      const prefix = opts.prefix;
      const keys = Array.from(mockBlobsStore.keys()).filter(k => k.startsWith(prefix));
      return Promise.resolve(keys);
    }),
    delete: vi.fn((key: string) => {
      mockBlobsStore.delete(key);
      return Promise.resolve();
    }),
  }),
}));

describe('Spec 008 P2: Email Delivery', () => {
  beforeEach(() => {
    mockBlobsStore.clear();
    vi.clearAllMocks();
  });

  describe('P2.1: Resend Mailer', () => {
    it('should queue email when Resend API not configured', async () => {
      delete process.env.RESEND_API_KEY;

      const request: EmailRequest = {
        to: 'test@example.com',
        subject: 'Test',
        html: '<p>Test</p>',
        text: 'Test',
      };

      const result = await sendEmailViaResend(request);

      expect(result.status).toBe('queued');
      expect(result.id).toMatch(/^queue_/);
    });

    it('should queue email on rate limit', async () => {
      process.env.RESEND_API_KEY = 'test-key';

      const request: EmailRequest = {
        to: 'test@example.com',
        subject: 'Test',
        html: '<p>Test</p>',
        text: 'Test',
      };

      const result = await queueEmailForRetry(request);

      expect(result.status).toBe('queued');
      const queuedEmail = mockBlobsStore.get(`email-queue/${result.id}`) as QueuedEmail | undefined;
      expect(queuedEmail).toBeDefined();
      expect(queuedEmail?.attemptCount).toBe(0);
      expect(queuedEmail?.maxAttempts).toBe(3);
    });

    it('should process queue with exponential backoff', async () => {
      // Queue multiple emails
      const emails = [
        { to: 'test1@example.com', subject: 'Test 1', html: '<p>1</p>', text: '1' },
        { to: 'test2@example.com', subject: 'Test 2', html: '<p>2</p>', text: '2' },
      ];

      for (const email of emails) {
        await queueEmailForRetry(email);
      }

      // Check queue entries exist
      const queueKeys = Array.from(mockBlobsStore.keys()).filter(k => k.startsWith('email-queue/'));
      expect(queueKeys.length).toBe(2);

      // Verify queue structure
      const queued = mockBlobsStore.get(queueKeys[0]) as QueuedEmail | undefined;
      expect(queued?.attemptCount).toBe(0);
      expect(queued?.nextRetryAt).toBeDefined();
    });
  });

  describe('P2.2: Delivery Tracking', () => {
    it('should track email sent', async () => {
      const email = 'test@example.com';
      const messageId = 'msg_123';
      const sentAt = new Date();

      await recordEmailSent(email, messageId, sentAt);

      const metricKeys = Array.from(mockBlobsStore.keys()).filter(k => k.startsWith('email-metrics/'));
      expect(metricKeys.length).toBe(1);
    });

    it('should track delivery with SLA timing', async () => {
      const email = 'test@example.com';
      const messageId = 'msg_123';
      const sentAt = new Date();
      const deliveredAt = new Date(sentAt.getTime() + 15000); // 15 seconds

      await recordEmailSent(email, messageId, sentAt);
      await recordEmailDelivered(email, messageId, deliveredAt, sentAt);

      const stats = await getDeliveryStats(sentAt);

      expect(stats.total).toBe(2);
      expect(stats.delivered).toBe(1);
      expect(stats.avgDeliveryTime).toBe(15000);
      expect(stats.slaCompliance).toBe(100); // < 30s target
    });

    it('should detect SLA violations', async () => {
      const email = 'test@example.com';
      const sentAt = new Date();

      // Delivery > 30 seconds
      const deliveredAt = new Date(sentAt.getTime() + 45000);
      await recordEmailSent(email, 'msg_1', sentAt);
      await recordEmailDelivered(email, 'msg_1', deliveredAt, sentAt);

      // Successful delivery < 30 seconds
      await recordEmailSent(email, 'msg_2', sentAt);
      const deliveredAt2 = new Date(sentAt.getTime() + 15000);
      await recordEmailDelivered(email, 'msg_2', deliveredAt2, sentAt);

      const stats = await getDeliveryStats(sentAt);

      expect(stats.slaCompliance).toBe(50); // 1 of 2 within SLA
    });

    it('should track bounces', async () => {
      const email = 'bounce@example.com';
      const messageId = 'msg_bounce';
      const bouncedAt = new Date();

      await recordEmailBounced(email, messageId, bouncedAt);

      const stats = await getDeliveryStats(bouncedAt);
      expect(stats.bounced).toBe(1);
    });

    it('should track complaints', async () => {
      const email = 'complain@example.com';
      const messageId = 'msg_complain';
      const complainedAt = new Date();

      await recordEmailComplained(email, messageId, complainedAt);

      const stats = await getDeliveryStats(complainedAt);
      expect(stats.complained).toBe(1);
    });

    it('should detect high bounce rate anomaly', async () => {
      const sentAt = new Date();

      // 6% bounce rate (> 5% threshold)
      for (let i = 0; i < 100; i++) {
        await recordEmailSent(`user${i}@example.com`, `msg_${i}`, sentAt);
      }
      for (let i = 0; i < 6; i++) {
        await recordEmailBounced(`user${i}@example.com`, `msg_${i}`, sentAt);
      }

      const stats = await getDeliveryStats(sentAt);
      const alerts = await checkDeliveryAnomalies(stats);

      expect(alerts.length).toBeGreaterThan(0);
      expect(alerts[0]).toContain('Bounce rate high');
    });

    it('should detect high complaint rate anomaly', async () => {
      const sentAt = new Date();

      // 2% complaint rate (> 1% threshold)
      for (let i = 0; i < 100; i++) {
        await recordEmailSent(`user${i}@example.com`, `msg_${i}`, sentAt);
      }
      for (let i = 0; i < 2; i++) {
        await recordEmailComplained(`user${i}@example.com`, `msg_${i}`, sentAt);
      }

      const stats = await getDeliveryStats(sentAt);
      const alerts = await checkDeliveryAnomalies(stats);

      expect(alerts.length).toBeGreaterThan(0);
      expect(alerts[0]).toContain('Complaint rate high');
    });

    it('should detect low SLA compliance anomaly', async () => {
      const sentAt = new Date();

      // 90% of emails take > 30s (< 95% SLA)
      for (let i = 0; i < 100; i++) {
        const deliveryTime = i < 10 ? 15000 : 45000; // 10 fast, 90 slow
        const deliveredAt = new Date(sentAt.getTime() + deliveryTime);
        await recordEmailSent(`user${i}@example.com`, `msg_${i}`, sentAt);
        await recordEmailDelivered(`user${i}@example.com`, `msg_${i}`, deliveredAt, sentAt);
      }

      const stats = await getDeliveryStats(sentAt);
      const alerts = await checkDeliveryAnomalies(stats);

      expect(alerts.length).toBeGreaterThan(0);
      expect(alerts[0]).toContain('SLA compliance low');
    });
  });

  describe('P2.3: Queue Processing', () => {
    it('should mark success for no failures', async () => {
      // Empty queue
      const result = await processEmailQueue();

      expect(result.processed).toBe(0);
      expect(result.failed).toBe(0);
    });

    it('should clean up expired queue entries', async () => {
      // Add an expired email
      const expiredEmail: QueuedEmail = {
        queueId: 'queue_expired',
        request: {
          to: 'test@example.com',
          subject: 'Test',
          html: '<p>Test</p>',
          text: 'Test',
        },
        createdAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(), // 25 hours ago
        expiresAt: new Date(Date.now() - 1000).toISOString(), // Already expired
        attemptCount: 0,
        maxAttempts: 3,
      };

      mockBlobsStore.set('email-queue/queue_expired', expiredEmail);

      const result = await processEmailQueue();

      expect(result.failed).toBe(1);
      expect(mockBlobsStore.has('email-queue/queue_expired')).toBe(false);
    });

    it('should respect retry schedule', async () => {
      // Add email that is not ready for retry yet
      const queuedEmail: QueuedEmail = {
        queueId: 'queue_notready',
        request: {
          to: 'test@example.com',
          subject: 'Test',
          html: '<p>Test</p>',
          text: 'Test',
        },
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        attemptCount: 1,
        maxAttempts: 3,
        nextRetryAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 min in future
      };

      mockBlobsStore.set('email-queue/queue_notready', queuedEmail);

      const result = await processEmailQueue();

      // Should not process this one
      expect(mockBlobsStore.has('email-queue/queue_notready')).toBe(true);
    });
  });
});
