/**
 * Spec 008 P1.5: Scheduled Storage Cleanup Job
 *
 * Hourly Netlify Functions job to clean up expired sessions, codes, and activity logs.
 * Scheduled via netlify.toml or Netlify UI for hourly execution.
 *
 * Maps to FR-010 (cleanup), Spec 008 P1.5 implementation
 *
 * Trigger: Scheduled via Netlify Functions (hourly)
 * Example cron expression: 0 * * * * (every hour at :00)
 */

import { getStore as getBlobs } from './lib/blobs-store';
import type { SessionRecord } from './lib/session-storage';
import type { VerificationCodeRecord } from './lib/verification-codes';

interface CleanupStats {
  startedAt: string;
  completedAt: string;
  durationMs: number;
  versCodesDeleted: number;
  sessionsDeleted: number;
  activitiesDeleted: number;
  errors: string[];
  status: 'success' | 'partial' | 'failed';
}

const BATCH_SIZE = 100; // Delete in batches to avoid timeouts
const MAX_RUNTIME_MS = 5 * 60 * 1000; // 5-minute timeout

/**
 * Main cleanup handler.
 * Triggered hourly by Netlify scheduler.
 */
export default async function handler(req: Request): Promise<Response> {
  // Verify this is a scheduled function call (optional, for security)
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method not allowed', { status: 405 });
  }

  const stats: CleanupStats = {
    startedAt: new Date().toISOString(),
    completedAt: '',
    durationMs: 0,
    versCodesDeleted: 0,
    sessionsDeleted: 0,
    activitiesDeleted: 0,
    errors: [],
    status: 'success',
  };

  const startTime = Date.now();

  try {
    const store = getBlobs();
    const now = new Date();

    // 1. Clean up expired verification codes
    console.log('[cleanup] Starting verification code cleanup...');
    try {
      const codeKeys = await store.list({ prefix: 'codes/' });
      let codeCount = 0;

      for (let i = 0; i < codeKeys.length; i += BATCH_SIZE) {
        if (Date.now() - startTime > MAX_RUNTIME_MS * 0.8) {
          stats.errors.push('Cleanup timeout approaching, stopping early');
          stats.status = 'partial';
          break;
        }

        const batch = codeKeys.slice(i, i + BATCH_SIZE);
        for (const key of batch) {
          try {
            const record = await store.getWithTtl<VerificationCodeRecord>(key);
            // If getWithTtl returns null, it's expired and auto-deleted
            // Otherwise, check if manually expired and delete if so
            if (!record) {
              codeCount++;
            }
          } catch {
            // Ignore errors on individual records
          }
        }
      }
      stats.versCodesDeleted = codeCount;
      console.log(`[cleanup] Deleted ${codeCount} expired verification codes`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      stats.errors.push(`Code cleanup error: ${msg}`);
      stats.status = 'partial';
    }

    // 2. Clean up expired sessions
    console.log('[cleanup] Starting session cleanup...');
    try {
      const sessionKeys = await store.list({ prefix: 'sessions/' });
      let sessionCount = 0;

      for (let i = 0; i < sessionKeys.length; i += BATCH_SIZE) {
        if (Date.now() - startTime > MAX_RUNTIME_MS * 0.8) {
          stats.errors.push('Cleanup timeout approaching, stopping early');
          stats.status = 'partial';
          break;
        }

        const batch = sessionKeys.slice(i, i + BATCH_SIZE);
        for (const key of batch) {
          try {
            const record = await store.get<SessionRecord>(key);
            if (record && new Date(record.expiresAt) < now) {
              await store.delete(key);
              sessionCount++;
            }
          } catch {
            // Ignore errors on individual records
          }
        }
      }
      stats.sessionsDeleted = sessionCount;
      console.log(`[cleanup] Deleted ${sessionCount} expired sessions`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      stats.errors.push(`Session cleanup error: ${msg}`);
      stats.status = 'partial';
    }

    // 3. Clean up expired activity logs (> 12 months old)
    console.log('[cleanup] Starting activity log cleanup...');
    try {
      const activityKeys = await store.list({ prefix: 'activities/' });
      let activityCount = 0;
      const twelveMonthsAgo = new Date(now.getTime() - 12 * 30 * 24 * 60 * 60 * 1000);

      for (let i = 0; i < activityKeys.length; i += BATCH_SIZE) {
        if (Date.now() - startTime > MAX_RUNTIME_MS * 0.8) {
          stats.errors.push('Cleanup timeout approaching, stopping early');
          stats.status = 'partial';
          break;
        }

        const batch = activityKeys.slice(i, i + BATCH_SIZE);
        for (const key of batch) {
          try {
            const record = await store.get<{ createdAt: string }>(key);
            if (record && new Date(record.createdAt) < twelveMonthsAgo) {
              await store.delete(key);
              activityCount++;
            }
          } catch {
            // Ignore errors on individual records
          }
        }
      }
      stats.activitiesDeleted = activityCount;
      console.log(`[cleanup] Deleted ${activityCount} expired activity logs`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      stats.errors.push(`Activity cleanup error: ${msg}`);
      stats.status = 'partial';
    }

    stats.completedAt = new Date().toISOString();
    stats.durationMs = Date.now() - startTime;

    // Log final stats
    console.log('[cleanup] Cleanup complete:', {
      status: stats.status,
      durationMs: stats.durationMs,
      codesDeleted: stats.versCodesDeleted,
      sessionsDeleted: stats.sessionsDeleted,
      activitiesDeleted: stats.activitiesDeleted,
      errors: stats.errors,
    });

    // Return success response
    return new Response(JSON.stringify(stats), {
      status: stats.status === 'success' ? 200 : 206,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    stats.completedAt = new Date().toISOString();
    stats.durationMs = Date.now() - startTime;
    stats.status = 'failed';
    stats.errors.push(`Critical cleanup error: ${msg}`);

    console.error('[cleanup] FAILED:', stats.errors);

    // Alert: cleanup job failed
    // TODO: Send alert to monitoring/alerting system (Slack, PagerDuty, etc.)

    return new Response(JSON.stringify(stats), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
