/**
 * Spec 008 P2.1: Resend Email Service with Retry Queue
 *
 * Email delivery service using Resend for transactional emails.
 * Implements retry logic with exponential backoff for failed deliveries.
 *
 * Maps to Spec 005 RA-T022 (email verification) + Spec 008 P2 (email delivery at scale)
 */

import { getStore as getBlobs } from './blobs-store';
import { randomUUID } from 'crypto';

export interface EmailRequest {
  to: string;
  subject: string;
  html: string;
  text: string;
  tags?: Record<string, string>;
}

export interface EmailDeliveryResult {
  id: string;
  status: 'accepted' | 'failed' | 'queued';
  timestamp: string;
  error?: string;
}

export interface QueuedEmail {
  queueId: string;
  request: EmailRequest;
  createdAt: string;
  expiresAt: string;
  attemptCount: number;
  maxAttempts: number;
  nextRetryAt?: string;
  lastError?: string;
}

const RESEND_API_BASE = 'https://api.resend.com';
const MAX_RETRIES = 3;
const RETRY_DELAYS_MS = [1000, 5000, 15000]; // 1s, 5s, 15s exponential backoff
const QUEUE_TTL_MS = 24 * 60 * 60 * 1000; // 24-hour queue retention

/**
 * Send email via Resend with automatic queue fallback
 */
export async function sendEmailViaResend(request: EmailRequest): Promise<EmailDeliveryResult> {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    throw new Error('RESEND_API_KEY not configured');
  }

  try {
    // Call Resend API
    const response = await fetch(`${RESEND_API_BASE}/emails`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'noreply@thisonetimeonacidcom.com',
        to: request.to,
        subject: request.subject,
        html: request.html,
        text: request.text,
        tags: request.tags,
      }),
    });

    if (response.status === 200) {
      const data = (await response.json()) as { id: string };
      return {
        id: data.id,
        status: 'accepted',
        timestamp: new Date().toISOString(),
      };
    } else if (response.status === 429) {
      // Rate limited - queue for retry
      return queueEmailForRetry(request);
    } else {
      const error = await response.text();
      throw new Error(`Resend API error: ${response.status} - ${error}`);
    }
  } catch (err) {
    // On error, queue for retry
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[resend-mailer] Send failed, queueing for retry:', errorMsg);
    return queueEmailForRetry(request);
  }
}

/**
 * Queue email for retry with exponential backoff
 */
export async function queueEmailForRetry(request: EmailRequest): Promise<EmailDeliveryResult> {
  const queueId = `queue_${randomUUID()}`;
  const now = new Date();

  const queuedEmail: QueuedEmail = {
    queueId,
    request,
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + QUEUE_TTL_MS).toISOString(),
    attemptCount: 0,
    maxAttempts: MAX_RETRIES,
    nextRetryAt: now.toISOString(), // Try immediately first
  };

  const store = getBlobs();
  const key = `email-queue/${queueId}`;
  await store.set(key, queuedEmail);

  return {
    id: queueId,
    status: 'queued',
    timestamp: now.toISOString(),
  };
}

/**
 * Process retry queue - called by scheduled function
 */
export async function processEmailQueue(): Promise<{ processed: number; failed: number }> {
  const store = getBlobs();
  const prefix = 'email-queue/';
  const keys = await store.list({ prefix });

  let processed = 0;
  let failed = 0;

  for (const key of keys) {
    const queuedEmail = await store.get<QueuedEmail>(key);
    if (!queuedEmail) continue;

    const now = new Date();

    // Check if expired
    if (new Date(queuedEmail.expiresAt) < now) {
      await store.delete(key);
      failed++;
      continue;
    }

    // Check if ready for retry
    const nextRetry = queuedEmail.nextRetryAt ? new Date(queuedEmail.nextRetryAt) : now;
    if (nextRetry > now) {
      continue; // Not ready yet
    }

    // Check if max retries exceeded
    if (queuedEmail.attemptCount >= queuedEmail.maxAttempts) {
      console.warn(`[resend-mailer] Max retries exceeded for ${queuedEmail.request.to}`);
      await store.delete(key);
      failed++;
      continue;
    }

    // Attempt to send
    try {
      const result = await sendEmailViaResendDirect(queuedEmail.request);
      if (result.status === 'accepted') {
        // Success - remove from queue
        await store.delete(key);
        processed++;
      } else {
        // Still failed - schedule next retry
        queuedEmail.attemptCount++;
        const nextRetryMs = RETRY_DELAYS_MS[Math.min(queuedEmail.attemptCount - 1, RETRY_DELAYS_MS.length - 1)];
        queuedEmail.nextRetryAt = new Date(now.getTime() + nextRetryMs).toISOString();
        queuedEmail.lastError = result.error;
        await store.set(key, queuedEmail);
        failed++;
      }
    } catch (err) {
      // Update queue entry with error
      queuedEmail.attemptCount++;
      queuedEmail.lastError = err instanceof Error ? err.message : 'Unknown error';
      const nextRetryMs = RETRY_DELAYS_MS[Math.min(queuedEmail.attemptCount - 1, RETRY_DELAYS_MS.length - 1)];
      queuedEmail.nextRetryAt = new Date(now.getTime() + nextRetryMs).toISOString();
      await store.set(key, queuedEmail);
      failed++;
    }
  }

  return { processed, failed };
}

/**
 * Direct send without queueing (internal use only)
 */
async function sendEmailViaResendDirect(request: EmailRequest): Promise<EmailDeliveryResult> {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    throw new Error('RESEND_API_KEY not configured');
  }

  const response = await fetch(`${RESEND_API_BASE}/emails`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || 'noreply@thisonetimeonacidcom.com',
      to: request.to,
      subject: request.subject,
      html: request.html,
      text: request.text,
      tags: request.tags,
    }),
  });

  if (response.status === 200) {
    const data = (await response.json()) as { id: string };
    return {
      id: data.id,
      status: 'accepted',
      timestamp: new Date().toISOString(),
    };
  } else {
    const errorMsg = await response.text();
    return {
      id: '',
      status: 'failed',
      timestamp: new Date().toISOString(),
      error: `Resend API error: ${response.status} - ${errorMsg}`,
    };
  }
}
