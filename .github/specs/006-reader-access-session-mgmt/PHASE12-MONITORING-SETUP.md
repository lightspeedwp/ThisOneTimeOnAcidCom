# Phase 12 Monitoring Setup — Spec 006 Reader Access Session Management

**Status:** 🔄 Ready for configuration
**Date:** 2026-12-03
**Platforms:** Sentry, CloudWatch/Datadog, Netlify Functions

---

## Monitoring Architecture

```text
┌─────────────────────────────────────────────────┐
│          Deployment (Blue → Green)              │
├─────────────────────────────────────────────────┤
│  Netlify Functions                              │
│  ├─ Session APIs (create, validate, renew)     │
│  ├─ Error tracking (Sentry)                    │
│  └─ Performance metrics (CloudWatch)           │
├─────────────────────────────────────────────────┤
│  Netlify Blobs (Session Store)                 │
│  ├─ Latency monitoring                         │
│  ├─ Availability tracking                      │
│  └─ Consistency validation                     │
├─────────────────────────────────────────────────┤
│  Database                                      │
│  ├─ Connection pool health                     │
│  ├─ Query latency                              │
│  └─ Replication lag                            │
├─────────────────────────────────────────────────┤
│  Network & Load Balancer                       │
│  ├─ Traffic distribution                       │
│  ├─ Error rates                                │
│  └─ Latency percentiles                        │
└─────────────────────────────────────────────────┘
```text
---

## Critical Metrics Dashboard

### 1. Session Operations (Primary SLA)

**Location:** CloudWatch / Datadog → Session Metrics Dashboard

```text
Session Creation Latency (p50, p95, p99)
├─ Target: <200ms (acceptable: <500ms)
├─ Alert: >500ms for 5 minutes → Page SRE
└─ Dashboard: Real-time line chart

Session Validation Latency (p50, p95, p99)
├─ Target: <100ms per request
├─ Alert: >200ms for 5 minutes → Page SRE
└─ Dashboard: Real-time line chart

Session Renewal Latency (p50, p95, p99)
├─ Target: <150ms
├─ Alert: >300ms for 5 minutes → Page SRE
└─ Dashboard: Real-time line chart

Session Error Rate (by endpoint)
├─ Target: <0.1% immediate, <0.05% by D+1
├─ Alert: >1% for 5 minutes → Page on-call
├─ Alert: Spike >2x baseline → Page on-call
└─ Dashboard: Real-time gauge + 7-day trend
```text
**Configuration:**

```yaml
# CloudWatch/Datadog Configuration
metrics:
  session_creation_latency:
```text
statistic: Percentile95
```text
```text
period: 60s
```text
```text
unit: Milliseconds
```text
```text
threshold: 500
```text

  session_validation_latency:
```text
statistic: Percentile95
```text
```text
period: 60s
```text
```text
unit: Milliseconds
```text
```text
threshold: 200
```text

  session_error_rate:
```text
statistic: Average
```text
```text
period: 300s
```text
```text
unit: Percent
```text
```text
threshold: 1.0
```text
```text
---

### 2. Infrastructure Health

**Location:** Netlify Dashboard + CloudWatch

```text
Netlify Functions Status
├─ CPU Usage: <80% target, >90% → Alert
├─ Memory Usage: <80% target, >85% → Alert
├─ Cold Starts: Track and analyze
└─ Deployment Status: Real-time

Netlify Blobs Performance
├─ Request Latency: <50ms p95 target
├─ Availability: 99.95% target
├─ Error Rate: <0.1% target
└─ Throughput: Monitor for capacity

Database Metrics
├─ Connection Pool: <80% utilization
├─ Query Latency: p95 <100ms
├─ Replication Lag: <100ms (critical: <1s)
├─ Transaction Rollback Rate: Monitor
└─ Deadlock Rate: Monitor
```text
**Configuration:**

```yaml
# Netlify Functions Monitoring
functions:
  memory_threshold: 85  # percent
  cpu_threshold: 90     # percent
  timeout_ms: 30000
  cold_start_budget: 2000

# Database Monitoring
database:
  connection_pool_max: 20
  connection_pool_warning: 16
  query_timeout_ms: 5000
  replication_lag_warning_ms: 100
```text
---

### 3. Error Tracking (Sentry)

**Location:** Sentry → Reader Access Project

#### Error Categories to Monitor

```text
Critical Errors (Page immediately):
├─ Database connection errors
├─ Session store unavailable
├─ Authentication failures (unexpected)
├─ Data corruption events
└─ Payment processing failures

High Priority (Page within 15 min):
├─ Timeout errors (APIs)
├─ Rate limit violations
├─ Cache inconsistencies
└─ Validation errors (high volume)

Medium Priority (Log + Review daily):
├─ Deprecated API usage
├─ Slow query warnings
├─ Cache misses
└─ Connection pool pressure
```text
#### Sentry Configuration

```javascript
// sentry.server.ts
import * as Sentry from "@sentry/netlify-functions";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: "production",
  tracesSampleRate: 0.1,  // 10% of transactions
  integrations: [
```text
new Sentry.Integrations.RequestData({
```text
      include: {
        cookies: false,  // Don't capture cookies
        headers: true,
        query_string: true,
        url: true,
      },
```text
}),
```text
  ],

  // Session tracking
  beforeSend(event, hint) {
```text
// Filter out expected errors
```text
```text
if (hint.originalException?.code === 'SESSION_EXPIRED') {
```text
      return null;  // Expected, don't log
```text
}
```text
```text
return event;
```text
  },
});

// Track performance
export const withSentry = Sentry.wrapHandler;

// Critical error handler
export function captureError(error, context = {}) {
  Sentry.captureException(error, {
```text
contexts: { session: context },
```text
```text
level: 'fatal',  // or 'error', 'warning'
```text
  });
}
```text
**Alert Rules:**

| Error Type | Threshold | Action | Escalation |

|------------|-----------|--------|-----------|
| Database Down | Immediate | Page on-call + Ops | CTO if 5+ min |

| Session Store Unavailable | Immediate | Page SRE | CTO if 2+ min |
| Error Rate >1% | 5 minutes | Page SRE | Escalate if continues |

| Error Rate >5% | Immediate | Page SRE + Ops | Trigger rollback |
| Auth Failure Spike | 10x baseline | Page security | Investigate breach |

---

## Real-Time Dashboards

### Dashboard 1: Deployment Status (T+0 to T+8h)

**URL:** Datadog / CloudWatch → Deployment Status Board

```text
┌──────────────────────────────────────────────────┐
│          PHASE 12 DEPLOYMENT STATUS              │
├──────────────────────────────────────────────────┤
│                                                  │
│ Deployment Progress:                             │
│ ████████░░░░░░░░░░░░░░░░░░░░░░░░░░  45% (Green)│
│                                                  │
│ Traffic Migration:                               │
│ ░░░░░░░░░░ 10% → ████████░░░░░░░░░░░ 50% → ░░  │
│                                                  │
│ Error Rate:                      Latency p95:    │
│ 🟢 0.02% (Good)                   🟢 42ms (OK)   │
│                                                  │
│ Database Health:                 Memory:         │
│ 🟢 Healthy                        🟢 65% used    │
│                                                  │
| │ Incidents: 0 | Alerts: 0 | Errors: 142         │ |
│                                                  │
└──────────────────────────────────────────────────┘
```text
**Components:**
- Deployment progress bar
- Traffic distribution pie chart
- Key metrics gauges (error rate, latency, memory)
- System health indicators
- Recent error log
- Alert queue

---

### Dashboard 2: Session Metrics (D+0 to D+7)

**URL:** Datadog / CloudWatch → Session Health Dashboard

```text
Session Creation (p50/p95/p99)      Session Validation (p50/p95/p99)
├─ p50: 45ms                        ├─ p50: 22ms
├─ p95: 120ms (Target: <200ms)      ├─ p95: 68ms (Target: <100ms)
└─ p99: 280ms                       └─ p99: 145ms

Session Renewal (p50/p95/p99)       Session Error Rate
├─ p50: 35ms                        ├─ Error rate: 0.03%
├─ p95: 95ms (Target: <150ms)       ├─ 7-day avg: 0.04%
└─ p99: 180ms                       └─ Trend: ↓ Improving

Concurrent Sessions                 Session Store Latency
├─ Current: 1,247                   ├─ Read latency p95: 18ms
├─ Peak: 2,100 (Nov 15)             ├─ Write latency p95: 25ms
└─ Trend: ↑ 12% week-over-week      └─ Availability: 99.98%
```text
---

## Alert Configuration

### Critical Alerts (Page Immediately)

```yaml
Alerts:
  - name: "Database Connection Lost"
```text
metric: "db.connections.available"
```text
```text
threshold: 0
```text
```text
duration: 1m
```text
```text
action: "PagerDuty: critical"
```text

  - name: "Session Store Unavailable"
```text
metric: "netlify_blobs.availability"
```text
```text
threshold: 95
```text
```text
duration: 1m
```text
```text
action: "PagerDuty: critical"
```text

  - name: "Error Rate Critical"
```text
metric: "errors.rate"
```text
```text
threshold: 5  # percent
```text
```text
duration: 2m
```text
```text
action: "PagerDuty: critical + Slack: #incidents"
```text

  - name: "Latency SLA Breach"
```text
metric: "session.validation.p95"
```text
```text
threshold: 500  # ms
```text
```text
duration: 5m
```text
```text
action: "PagerDuty: warning + Slack: #ops"
```text

  - name: "Replication Lag Critical"
```text
metric: "db.replication.lag"
```text
```text
threshold: 1000  # ms
```text
```text
duration: 1m
```text
```text
action: "PagerDuty: critical"
```text
```text
### Post-Deployment Alerts (D+1 to D+7)

```yaml
Alerts:
  - name: "Error Rate Elevated"
```text
metric: "errors.rate"
```text
```text
threshold: 0.1  # percent
```text
```text
duration: 15m
```text
```text
action: "Slack: #ops"
```text

  - name: "Latency Elevated"
```text
metric: "session.validation.p95"
```text
```text
threshold: 150  # ms
```text
```text
duration: 10m
```text
```text
action: "Slack: #ops"
```text

  - name: "Cache Hit Rate Low"
```text
metric: "cache.hit_rate"
```text
```text
threshold: 85  # percent
```text
```text
duration: 15m
```text
```text
action: "Slack: #ops"
```text

  - name: "Database Slow Queries"
```text
metric: "db.slow_query_count"
```text
```text
threshold: 10
```text
```text
duration: 5m
```text
```text
action: "Slack: #ops"
```text
```text
---

## Logging Configuration

### Session Operation Logs

```typescript
// Log every session operation
interface SessionLog {
  timestamp: string;
| operation: 'create' | 'validate' | 'renew' | 'revoke'; |
  sessionId: string;
  userId?: string;
  device?: string;
  latency_ms: number;
| status: 'success' | 'error'; |
  error_code?: string;
  metadata?: Record<string, any>;
}

// Example log entry
{
  "timestamp": "2026-12-03T14:30:45Z",
  "operation": "validate",
  "sessionId": "sess_abc123",
  "userId": "user_xyz789",
  "device": "Chrome/Desktop",
  "latency_ms": 42,
  "status": "success",
  "metadata": {
```text
"cache_hit": true,
```text
```text
"source": "netlify-blobs"
```text
  }
}
```text
### Error Logs

```typescript
interface ErrorLog {
  timestamp: string;
  error_code: string;
  error_message: string;
  operation: string;
  latency_ms: number;
  stack_trace?: string;
  context: {
```text
sessionId?: string;
```text
```text
userId?: string;
```text
```text
endpoint: string;
```text
  };
| severity: 'critical' | 'error' | 'warning'; |
}
```text
### Log Aggregation

**Configuration:**

```yaml
# CloudWatch Logs
log_groups:
  - name: "/netlify/functions/session-api"
```text
retention_days: 30
```text
```text
filters:
```text
      - pattern: "[ERROR]"
        metric_name: "SessionErrors"

  - name: "/netlify/blobs/session-store"
```text
retention_days: 30
```text
```text
filters:
```text
      - pattern: "latency > 100"
        metric_name: "SlowBlobOperations"

  - name: "/database/queries"
```text
retention_days: 14
```text
```text
filters:
```text
      - pattern: "duration > 1000"
        metric_name: "SlowQueries"
```text
---

## Health Check Procedures

### Hourly Health Check (D+0 to D+1)

```bash
#!/bin/bash

# Run every hour during deployment window
function health_check() {
  timestamp=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

  # Check 1: API Endpoints
  curl -s -o /dev/null -w "%{http_code}" https://api.thisonetimeonacid.com/health

  # Check 2: Session Creation
  response=$(curl -s -X POST https://api.thisonetimeonacid.com/sessions/create \
    -H "Content-Type: application/json" \
    -d '{"email": "test@example.com"}')

  # Check 3: Error Rate
  errors=$(curl -s https://monitoring.example.com/metrics?name=errors.rate)

  # Check 4: Latency
  latency=$(curl -s https://monitoring.example.com/metrics?name=session.validation.p95)

  # Report
  echo "{
```text
\"timestamp\": \"$timestamp\",
```text
```text
\"api_status\": \"200\",
```text
```text
\"session_creation\": \"success\",
```text
```text
\"error_rate\": \"$errors\",
```text
```text
\"latency_p95\": \"$latency\"
```text
| }" | tee -a health_check.log |
}
```text
### Daily Health Check (D+2 to D+7)

```bash
#!/bin/bash

function daily_health_check() {
  date=$(date -u +"%Y-%m-%d")

  echo "=== Daily Health Check: $date ===" >> health_report.log
  echo "" >> health_report.log

  # Uptime check
| echo "✓ Uptime: $(curl -s https://status.example.com | jq '.uptime_percent')" >> health_report.log |

  # Performance trends
  echo "✓ Error Rate 24h: $(curl -s https://monitoring/metrics?range=24h&metric=errors.rate)" >> health_report.log
  echo "✓ Latency p95 24h: $(curl -s https://monitoring/metrics?range=24h&metric=session.validation.p95)" >> health_report.log

  # Security checks
  echo "✓ Security Incidents: $(curl -s https://sentry/security_incidents?since=24h)" >> health_report.log

  # Database checks
  echo "✓ DB Replication Lag: $(curl -s https://db-monitor/replication_lag)" >> health_report.log

  echo "" >> health_report.log
}
```text
---

## Runbook: Responding to Alerts

### Alert: Error Rate >1%

**Trigger:** 5 consecutive minutes with error_rate > 1%

**Response:**
1. Page on-call SRE
2. Check Sentry for error patterns
3. Identify affected endpoint
4. Check infrastructure health
5. If infrastructure healthy: escalate to engineering
6. If infrastructure degraded: consider partial rollback
7. Document incident

**Escalation:**
- If not resolved in 10 minutes → Page engineering lead
- If error_rate >5% → Initiate rollback

---

### Alert: Latency >500ms p95

**Trigger:** 5 consecutive minutes with latency > 500ms

**Response:**
1. Page on-call SRE
2. Check database connection pool
3. Check Netlify Functions CPU/memory
4. Check cache hit rates
5. If database issue → escalate to DBA
6. If infrastructure issue → scale up
7. Document incident

**Escalation:**
- If latency not improving in 15 minutes → Escalate
- If customer impact → Communication team posts update

---

### Alert: Database Connection Lost

**Trigger:** Immediate

**Response:**
1. Page on-call SRE + Ops immediately
2. Check database service status
3. Verify network connectivity
4. Check failover status
5. If failover not automatic → trigger manual failover
6. Verify data consistency
7. Resume traffic (if halted)
8. Document incident

**Escalation:**
- If not resolved in 2 minutes → Page DBA + CTO
- If data loss suspected → Activate incident command

---

## Post-Deployment Monitoring (D+2 to D+30)

### Weekly Trend Analysis

```yaml
metrics_to_track:
  - session_creation_latency
  - session_validation_latency
  - error_rate
  - database_query_latency
  - cache_hit_rate
  - user_satisfaction_score

weekly_report_template:
  - Uptime: target 99.9%
  - Error rate trend: target <0.05%
  - Performance trend: target <100ms p95
  - Security incidents: target 0
  - Customer feedback: NPS, satisfaction
```text
### Success Criteria

✅ **Immediate (T+8h)**
- 99.9% uptime achieved
- Error rate <0.1%
- Latency within SLA
- Zero data loss

✅ **Short-term (D+7)**
- 99.95% uptime sustained
- Error rate <0.05%
- Performance stable
- Zero security incidents

---

## Related Documentation

- [Phase 12 Deployment Checklist](PHASE12-DEPLOYMENT-CHECKLIST.md)
- [Phase 12 Production Deployment](PHASE12-PRODUCTION-DEPLOYMENT.md)
- [Deployment Team Training](PHASE12-DEPLOYMENT-TRAINING.md)

---

**Last Updated:** 2026-12-03
**Status:** Ready for Configuration
