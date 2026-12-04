/**
 * Spec 008 P2.1: Resend Email Service with Retry Queue
 *
 * Email delivery service using Resend for transactional emails.
 * Implements retry logic with exponential backoff for failed deliveries.
 *
 * Maps to Spec 005 RA-T022 (email verification) + Spec 008 P2 (email delivery at scale)
 */

import { getStore as getBlobs } from '../blobs';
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
    return queueEmailForRetry(request);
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

    if (response.status >= 200 && response.status < 300) {
      const data = (await response.json()) as { id: string };
      return {
        id: data.id,
        status: 'accepted',
        timestamp: new Date().toISOString(),
      };
    } else if (response.status === 429 || response.status >= 500) {
      // Rate limited or server error - queue for retry
      return queueEmailForRetry(request);
    } else if (response.status >= 400 && response.status < 500) {
      // Permanent client error - don't retry
      const error = await response.text();
      return {
        id: '',
        status: 'failed',
        timestamp: new Date().toISOString(),
        error: `Resend API error: ${response.status} - ${error}`,
      };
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
  await store.set(key, JSON.stringify(queuedEmail));

  return {
    id: queueId,
    status: 'queued',
    timestamp: now.toISOString(),
  };
}
