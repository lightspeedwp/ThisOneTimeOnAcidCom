/**
 * Spec 008 P2.2: Email Delivery Tracking & Monitoring
 *
 * Track email delivery metrics: sent, delivered, failed, bounced.
 * Calculate SLA compliance (< 30 seconds).
 * Alert on anomalies: bounce rate > 5%, complaint rate high, quota 80%+
 *
 * Maps to Spec 008 P2 (email delivery monitoring)
 */

import { getStore as getBlobs } from './blobs-store';

export interface DeliveryMetric {
  timestamp: string;
  email: string;
  messageId: string;
  status: 'accepted' | 'delivered' | 'bounced' | 'complained' | 'failed';
  deliveryTime?: number; // milliseconds
  error?: string;
  tags?: Record<string, string>;
}

export interface DeliveryStats {
  period: string; // ISO 8601 date
  total: number;
  accepted: number;
  delivered: number;
  failed: number;
  bounced: number;
  complained: number;
  avgDeliveryTime?: number;
  slaCompliance?: number; // percentage of emails delivered < 30s
  bounceRate?: number; // percentage
  complaintRate?: number; // percentage
}

const METRICS_TTL_MS = 90 * 24 * 60 * 60 * 1000; // 90-day retention
const SLA_TARGET_MS = 30 * 1000; // 30 seconds

/**
 * Log email delivery metric
 */
export async function logDeliveryMetric(metric: DeliveryMetric): Promise<void> {
  const store = getBlobs();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + METRICS_TTL_MS);

  const dateStr = metric.timestamp.split('T')[0];
  const uniqueId = `${metric.messageId}_${metric.status}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const key = `email-metrics/${dateStr}/${uniqueId}`;
  await store.setWithTtl(key, metric, expiresAt);
}

/**
 * Record email sent (from Resend API response)
 */
export async function recordEmailSent(email: string, messageId: string, sentAt: Date): Promise<void> {
  await logDeliveryMetric({
    timestamp: sentAt.toISOString(),
    email,
    messageId,
    status: 'accepted',
  });
}

/**
 * Record email delivery confirmation (from webhook or polling)
 */
export async function recordEmailDelivered(
  email: string,
  messageId: string,
  deliveredAt: Date,
  sentAt: Date
): Promise<void> {
  const deliveryTime = deliveredAt.getTime() - sentAt.getTime();
  await logDeliveryMetric({
    timestamp: deliveredAt.toISOString(),
    email,
    messageId,
    status: 'delivered',
    deliveryTime,
  });
}

/**
 * Record delivery failure
 */
export async function recordEmailFailed(
  email: string,
  messageId: string,
  failedAt: Date,
  error: string
): Promise<void> {
  await logDeliveryMetric({
    timestamp: failedAt.toISOString(),
    email,
    messageId,
    status: 'failed',
    error,
  });
}

/**
 * Record bounce (Resend webhook)
 */
export async function recordEmailBounced(email: string, messageId: string, bouncedAt: Date): Promise<void> {
  await logDeliveryMetric({
    timestamp: bouncedAt.toISOString(),
    email,
    messageId,
    status: 'bounced',
  });
}

/**
 * Record complaint (Resend webhook)
 */
export async function recordEmailComplained(email: string, messageId: string, complainedAt: Date): Promise<void> {
  await logDeliveryMetric({
    timestamp: complainedAt.toISOString(),
    email,
    messageId,
    status: 'complained',
  });
}

/**
 * Calculate delivery stats for a given date
 */
export async function getDeliveryStats(date: Date): Promise<DeliveryStats> {
  const store = getBlobs();
  const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD
  const prefix = `email-metrics/${dateStr}`;

  const keys = await store.list({ prefix });
  const metrics: DeliveryMetric[] = [];

  for (const key of keys) {
    const metric = await store.getWithTtl<DeliveryMetric>(key);
    if (metric) {
      metrics.push(metric);
    }
  }

  // Calculate stats
  const total = metrics.length;
  const accepted = metrics.filter(m => m.status === 'accepted').length;
  const delivered = metrics.filter(m => m.status === 'delivered').length;
  const failed = metrics.filter(m => m.status === 'failed').length;
  const bounced = metrics.filter(m => m.status === 'bounced').length;
  const complained = metrics.filter(m => m.status === 'complained').length;

  const deliveredMetrics = metrics.filter(m => m.status === 'delivered' && m.deliveryTime);
  const avgDeliveryTime = deliveredMetrics.length > 0
    ? deliveredMetrics.reduce((sum, m) => sum + (m.deliveryTime || 0), 0) / deliveredMetrics.length
    : undefined;

  const slaMetrics = deliveredMetrics.filter(m => (m.deliveryTime || 0) < SLA_TARGET_MS);
  const slaCompliance = delivered > 0
    ? Math.round((slaMetrics.length / delivered) * 100)
    : undefined;

  const bounceRate = total > 0
    ? Math.round((bounced / total) * 100)
    : undefined;

  const complaintRate = total > 0
    ? Math.round((complained / total) * 100)
    : undefined;

  return {
    period: dateStr,
    total,
    accepted,
    delivered,
    failed,
    bounced,
    complained,
    avgDeliveryTime,
    slaCompliance,
    bounceRate,
    complaintRate,
  };
}

/**
 * Check for delivery anomalies (alerts)
 */
export async function checkDeliveryAnomalies(stats: DeliveryStats): Promise<string[]> {
  const alerts: string[] = [];

  if (stats.bounceRate && stats.bounceRate > 5) {
    alerts.push(`Bounce rate high: ${stats.bounceRate}% (target < 5%)`);
  }

  if (stats.complaintRate && stats.complaintRate > 1) {
    alerts.push(`Complaint rate high: ${stats.complaintRate}% (target < 1%)`);
  }

  if (stats.slaCompliance && stats.slaCompliance < 95) {
    alerts.push(`SLA compliance low: ${stats.slaCompliance}% (target >= 95%)`);
  }

  if (stats.failed > 0 && stats.total > 0 && stats.failed / stats.total > 0.05) {
    alerts.push(`Failure rate high: ${Math.round((stats.failed / stats.total) * 100)}% (target < 5%)`);
  }

  return alerts;
}
