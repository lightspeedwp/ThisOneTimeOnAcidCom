/**
 * Spec 008 P2.3: Email Queue Processor (Scheduled Function)
 *
 * Processes retry queue for failed email deliveries.
 * Scheduled to run every 5 minutes during business hours, every 30 minutes off-hours.
 * Implements exponential backoff with configurable retry limits.
 *
 * Maps to Spec 008 P2 (email delivery at scale, retry strategy)
 */

import { processEmailQueue } from './lib/resend-mailer';

interface ProcessResult {
  startedAt: string;
  completedAt: string;
  durationMs: number;
  processed: number;
  failed: number;
  status: 'success' | 'partial' | 'failed';
}

/**
 * Process pending email queue entries
 */
export default async function handler(req: Request): Promise<Response> {
  // Verify this is a scheduled function call (optional, for security)
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method not allowed', { status: 405 });
  }

  const startTime = Date.now();
  const startedAt = new Date().toISOString();

  try {
    // Process the email queue
    const result = await processEmailQueue();

    const completedAt = new Date().toISOString();
    const durationMs = Date.now() - startTime;

    const response: ProcessResult = {
      startedAt,
      completedAt,
      durationMs,
      processed: result.processed,
      failed: result.failed,
      status: result.failed === 0 ? 'success' : 'partial',
    };

    console.log('[process-email-queue]', {
      status: response.status,
      processed: response.processed,
      failed: response.failed,
      durationMs: response.durationMs,
    });

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    const completedAt = new Date().toISOString();
    const durationMs = Date.now() - startTime;

    const response: ProcessResult = {
      startedAt,
      completedAt,
      durationMs,
      processed: 0,
      failed: -1,
      status: 'failed',
    };

    console.error('[process-email-queue] FAILED:', errorMsg);

    return new Response(JSON.stringify(response), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
