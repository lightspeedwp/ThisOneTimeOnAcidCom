# Phase 12 Deployment Team Training — Spec 006 Reader Access Session Management

**Status:** 🔄 Ready for team briefing  
**Date:** 2026-12-03  
**Duration:** 2 hours total (3 sessions of 40 min each)  

---

## Training Overview

### Session 1: Deployment Architecture & Blue-Green Strategy (40 min)

**Audience:** All deployment team members  
**Prerequisites:** Understand Netlify Functions basics  

#### Learning Objectives

By the end of this session, participants will:
- Understand the blue-green deployment strategy
- Know the role of each infrastructure component
- Understand traffic migration percentages and timing
- Recognize the deployment decision points

#### Content

**1. Blue-Green Deployment Model (10 min)**

```text
Before Deployment (Blue Stack):
├─ Netlify Functions (prod-v1)
├─ Netlify Blobs (session-store-v1)
├─ Database (current state)
└─ All traffic routed here (100%)

During Deployment (Both Active):
├─ Blue Stack (prod-v1)
│  └─ 100% → 50% → 0% traffic
├─ Green Stack (prod-v2) [NEW]
│  └─ 0% → 10% → 50% → 100% traffic
└─ Full rollback available at any point

After Successful Deployment (Green Stack):
├─ Green Stack (prod-v2)
├─ All traffic here (100%)
├─ Blue Stack retained 48h for rollback
└─ Monitoring continues 24/7
```text

**Benefits of Blue-Green:**
- ✅ Zero-downtime deployment
- ✅ Instant rollback capability
- ✅ Full production test before cutover
- ✅ Parallel testing of both stacks
- ✅ Database migrations can be verified

**Trade-offs:**
- Requires 2x infrastructure temporarily
- More complex than rolling updates
- Database consistency during migration critical

---

**2. Infrastructure Components (15 min)**

**Netlify Functions (Compute)**
- Runs session API code
- Stateless (scales independently)
- Cold starts tracked (<2s budget)
- Deployment: `npm run build && netlify deploy`

**Netlify Blobs (Storage)**
- Stores active sessions
- Strong consistency model
- Automatic failover
- Monitoring: Availability, latency

**Database (Persistence)**
- Stores user data, reader info
- Replication to staging
- Backup retention: 48h minimum
- Critical for rollback

**Load Balancer (Traffic)**
- Routes traffic to Blue or Green
- Gradual traffic shift (10% → 50% → 100%)
- Tracks traffic metrics
- Can instant rollback all traffic

**Monitoring Stack**
- Sentry: Error tracking
- CloudWatch/Datadog: Metrics
- Alerts: Triggers team notifications

---

**3. Deployment Timeline (10 min)**

```text
D-7: Code Freeze
├─ No new commits
├─ Hotfixes only (documented)
└─ All PRs merged

D-5: Staging Soak Test
├─ 48h production code running
├─ Load test: 1000+ concurrent readers
└─ Failover testing

D-3: Deployment Rehearsal
├─ Full dry-run deployment
├─ Monitoring alert testing
├─ Team confidence check
└─ Runbook walkthrough

D-1: Final Checks
├─ All systems green
├─ Team briefing
├─ Support team ready
└─ Communication prepared

D+0: Deployment Day (2-5 PM UTC)
├─ T+0h: Green deployment
├─ T+15m: 10% traffic migration
├─ T+45m: 50% traffic migration
├─ T+1.5h: 100% traffic migration
├─ T+2h: Stability confirmed
├─ T+4h: Blue decommission
└─ T+8h: Deployment complete

D+1-7: Monitoring & Validation
├─ 24h hourly checks
├─ Daily trend analysis
├─ Debrief meetings
└─ Retrospective (D+7)
```text

---

**4. Decision Points (5 min)**

```text
Key Deployment Decisions:

DECISION 1 (T+15m after 10% migration):
├─ Metric: Error rate < 1% AND Latency < 100ms p95
├─ If YES → Proceed to 50%
├─ If NO → HALT and investigate
└─ Owner: Deployment Lead

DECISION 2 (T+45m after 50% migration):
├─ Metric: Error rate < 1% AND Latency < 100ms p95
├─ If YES → Proceed to 100%
├─ If NO → ROLLBACK
└─ Owner: Deployment Lead

DECISION 3 (T+2h after 100% migration):
├─ Metric: Error rate < 0.1% AND NO incidents
├─ If YES → Keep Green, decommission Blue
├─ If NO → ROLLBACK immediately
└─ Owner: SRE Lead + Deployment Lead
```text

---

**Q&A Session (5 min)**

---

---

### Session 2: Monitoring, Alerting & Incident Response (40 min)

**Audience:** SREs, on-call engineers  
**Prerequisites:** Understand monitoring dashboards  

#### Learning Objectives

- Navigate deployment monitoring dashboards
- Respond to critical alerts
- Execute rollback procedures
- Communicate incidents to stakeholders

#### Content

**1. Monitoring Dashboards Overview (10 min)**

**Primary Dashboard: Deployment Status**

Accessible during deployment at: `https://monitoring.example.com/deployment-status`

Metrics displayed:
- Deployment progress (0-100%)
- Traffic distribution (Blue %)
- Error rate (target <0.1%)
- Latency p95 (target <100ms)
- Database health (replication lag, connections)
- Recent errors (top 5)
- Alert queue

**How to read the dashboard:**
- 🟢 Green: All metrics within target
- 🟡 Yellow: Metric approaching threshold (investigate)
- 🔴 Red: Critical threshold exceeded (action required)

**Example:**
```text
Error Rate: 🟡 0.8% (Target: <1%)
└─ Trending: ↑ Increasing (investigate if continues)
└─ Top errors: Session validation timeout (45%), DB connection (30%)
└─ Action: Check database connection pool, increase if needed
```text

---

**2. Critical Alerts & Response (15 min)**

**Alert: Error Rate >1% (5 min consecutive)**

```text
TRIGGER:
├─ Metric: errors.rate > 1%
├─ Duration: 5 consecutive minutes
└─ Severity: 🔴 Critical

IMMEDIATE ACTIONS:
1. Acknowledge alert in PagerDuty
2. Navigate to Sentry → Errors page
3. Identify affected endpoint
4. Check error pattern:
   └─ Connection errors? → Check database
   └─ Timeout errors? → Check latency
   └─ Validation errors? → Check data format

RESPONSE PATHS:
Path A: Infrastructure Issue (DB, Blobs, Functions)
└─ Call: Infrastructure escalation team
└─ Action: Check health checks, possible auto-recovery
└─ Fallback: Consider partial rollback

Path B: Code Issue (newly deployed)
└─ Diagnosis: Review recent deployments
└─ Action: Engage engineering team
└─ Fallback: Rollback to previous version

Path C: Load Issue (more traffic than expected)
└─ Check: Current traffic levels
└─ Action: Scale up infrastructure
└─ Monitor: Watch if error rate decreases

DECISION (at 10 min):
├─ If resolved: Document incident, continue monitoring
├─ If not resolved: Escalate to Deployment Lead
└─ If error rate >5%: Initiate ROLLBACK immediately
```text

---

**Alert: Latency >500ms p95 (5 min consecutive)**

```text
TRIGGER:
├─ Metric: session.validation.p95 > 500ms
├─ Duration: 5 consecutive minutes
└─ Severity: 🟡 Warning (escalates if continues)

ROOT CAUSE DIAGNOSIS:

1. Check Database (most common)
   ├─ Command: SELECT avg(duration) FROM slow_queries
   ├─ Expected: <100ms
   └─ If high: DB under load or replication lag issue

2. Check Netlify Functions
   ├─ Metric: Function duration + initialization
   ├─ Expected: <400ms (200ms + 200ms buffer)
   └─ If high: May need to optimize code or increase memory

3. Check Cache Hit Rate
   ├─ Metric: cache.hit_rate
   ├─ Expected: >90%
   └─ If low: Cache not warming properly

4. Check Network
   ├─ Metric: Network latency to Blobs
   ├─ Expected: <50ms
   └─ If high: Network congestion or geographic issue

RESPONSE:
├─ Database issue → Increase connection pool size
├─ Function issue → Review function optimization
├─ Cache issue → Restart cache layer
└─ Network issue → Check CDN configuration
```text

---

**Alert: Database Connection Lost**

```text
TRIGGER:
├─ Metric: db.connections.available = 0
├─ Duration: Immediate
└─ Severity: 🔴 CRITICAL

IMMEDIATE ACTIONS (within 30 seconds):
1. Page on-call: SRE, DBA, Ops
2. Assess impact:
   └─ Check traffic: Is it increasing errors?
   └─ Check failover: Is secondary DB active?

DIAGNOSIS:
1. Check database service status
2. Check network connectivity
3. Check failover status
4. Check connection pool logs

RESPONSE OPTIONS:

Option A: Automatic Failover (ideal)
├─ Failover already activated
├─ Monitor for data consistency
└─ Document incident

Option B: Manual Failover Needed
├─ Command: `aws rds promote-read-replica ...`
├─ Verify: New primary is accepting connections
└─ Redirect: Update connection string

Option C: Connection Restart
├─ Command: `aws lambda update-function-configuration ...`
├─ Action: Restart all functions to clear stale connections
└─ Monitor: Watch for reconnection success

DECISION (at 2 min):
├─ If database recovered: Resume normal operations
├─ If database not recovered: Activate rollback procedure
└─ If data loss suspected: Stop traffic immediately
```text

---

**3. Rollback Procedures (10 min)**

**Automatic Rollback (should trigger automatically)**

```text
When Automatic Rollback Triggers:
├─ Error rate > 5% for 2 minutes
├─ Latency > 1000ms p95 for 2 minutes
├─ Database connectivity lost
└─ Security alert triggered

Automatic Rollback Flow:
1. Alert system detects critical condition
2. Automated checks verify rollback safety
3. All traffic routed back to Blue
4. Blue stack verified healthy
5. Green stack placed in "failed" state
6. Alert sent: "Automatic rollback triggered"

Your role: Monitor, verify data integrity, engage engineering
```text

---

**Manual Rollback Steps**

```text
Step 1: Assess (1 min)
├─ Confirm problem in Green stack
├─ Verify Blue stack is healthy
├─ Check data consistency

Step 2: Notify (1 min)
├─ Slack: #ops "Rolling back due to [reason]"
├─ Notify: Engineering lead, Product lead

Step 3: Execute Rollback (3 min)
├─ Access: Load Balancer console
├─ Action: Set Green traffic to 0% (instantly)
├─ Action: Set Blue traffic to 100%
├─ Verify: Traffic graph shows switch

Step 4: Verify (5 min)
├─ Check: Error rate returns to normal
├─ Check: Latency returns to baseline
├─ Check: Database replication lag < 100ms
└─ Check: No data loss occurred

Step 5: Post-Mortem (ongoing)
├─ Collect: Logs, metrics, error traces
├─ Document: What went wrong
├─ Identify: Root cause
└─ Plan: Fix for next deployment

Total Rollback Time: ~10 minutes
Target: <15 minutes to full stability
```text

---

**4. Communicating with Stakeholders (5 min)**

**During Deployment**

```text
Timeline of Communications:

T+0: "Deployment started"
└─ Channel: #ops
└─ Message: "Green stack deployment in progress"

T+15m: "10% traffic migrated"
└─ Channel: #ops
└─ Message: "10% traffic on Green, monitoring in progress"

T+45m: "50% traffic migrated"
└─ Channel: #ops
└─ Message: "50% traffic on Green, all metrics green"

T+2h: "Full traffic migrated"
└─ Channel: #status, #ops
└─ Message: "✅ Deployment successful, 100% traffic on Green"

If Rollback Occurs:
└─ Channel: #status, #incidents
└─ Message: "Issue detected, rolling back to previous version"
└─ Action: Notify customer support
```text

**What to include in updates:**
- Current traffic % on Green
- Error rate and latency metrics
- Status of key operations
- Next steps in deployment
- If issues: time to resolution estimate

---

---

### Session 3: Hands-On Runbook Walkthrough (40 min)

**Audience:** Entire deployment team (all roles)  
**Prerequisites:** Completed Sessions 1 & 2  

#### Learning Objectives

- Understand your role in the deployment
- Practice your part of the deployment
- Ask questions and clarify procedures
- Build team confidence

#### Content

**1. Role Definitions (10 min)**

**Deployment Lead**
```text
Responsibilities:
├─ Overall coordination of deployment
├─ Makes traffic migration decisions
├─ Communicates status to stakeholders
├─ Decides whether to proceed or rollback
├─ Leads post-deployment retrospective

Required Access:
├─ Load balancer console (traffic control)
├─ CloudWatch/Datadog dashboards
├─ Slack #ops channel (post updates)
└─ PagerDuty (acknowledge alerts)

Skill Requirements:
├─ Calm decision-making under pressure
├─ Comfort with live traffic changes
├─ Experience with this codebase
└─ Good communication skills

Decision Points:
├─ T+15m: Approve 10% → 50% transition
├─ T+45m: Approve 50% → 100% transition
└─ T+2h: Approve keeping Green stack
```text

**SRE Lead**
```text
Responsibilities:
├─ Monitoring dashboard oversight
├─ Alert triage and response
├─ Infrastructure health assessment
├─ Escalation to on-call engineers
├─ Database consistency checks

Required Access:
├─ CloudWatch/Datadog dashboards
├─ Sentry error tracking
├─ Database monitoring tools
├─ PagerDuty (page teams)
└─ Terraform/Infrastructure code

Skill Requirements:
├─ Database replication knowledge
├─ Linux/Cloud infrastructure
├─ Networking basics
├─ Emergency triage experience

Alert Responsibilities:
├─ Error rate > 1%
├─ Latency > 500ms p95
├─ Database issues
└─ Cache/Blob store issues
```text

**Engineering Lead (On-Call)**
```text
Responsibilities:
├─ Code issue diagnosis
├─ Quick fixes for minor issues
├─ Escalation path for major issues
├─ Post-incident root cause analysis
├─ Code review for hotfixes

Required Access:
├─ GitHub repository
├─ Sentry full access
├─ Application logs
└─ Deployment tools

Skill Requirements:
├─ Application codebase knowledge
├─ Debugging complex issues
├─ Performance optimization
└─ Team communication

Alert Responsibilities:
├─ Code-related errors
├─ Application logic issues
├─ Performance optimizations needed
└─ Post-deployment validation
```text

**Operations/Infrastructure**
```text
Responsibilities:
├─ Green stack provisioning
├─ Database failover management
├─ Network/CDN configuration
├─ Blue stack decommissioning
├─ Infrastructure monitoring

Required Access:
├─ AWS/Cloud console (full)
├─ Database administration tools
├─ Network configuration
└─ Terraform state

Skill Requirements:
├─ Cloud infrastructure
├─ Database administration
├─ Networking
└─ Infrastructure as code

Tasks:
├─ Deploy Green stack (T+0)
├─ Monitor infrastructure health
├─ Manage traffic routing
└─ Provision backup resources
```text

**Security Lead**
```text
Responsibilities:
├─ Security alert monitoring
├─ Incident response (security)
├─ Verification of security configs
├─ Audit logging verification
└─ Post-deployment security check

Required Access:
├─ Sentry security alerts
├─ Security monitoring tools
├─ Audit logs
└─ Infrastructure security configs

Skill Requirements:
├─ Application security
├─ Incident response
├─ Authentication/authorization
└─ Data protection

Alert Responsibilities:
├─ Authentication failures (spike)
├─ Suspicious API patterns
├─ Security misconfigurations
└─ Data protection violations
```text

---

**2. Pre-Deployment Checklist Walkthrough (10 min)**

**Team Exercise: Review the Checklist**

```text
Deployment Lead:
├─ Walk through D-7 through D-1 checklist items
├─ Explain why each check is important
├─ Identify which team member owns each check
└─ Ask: "Any questions about the pre-deployment phase?"

SRE Lead:
├─ Demonstrate how to access the monitoring dashboard
├─ Show where to look for key metrics
├─ Explain what values indicate problems
└─ Practice navigating the dashboard together

Security Lead:
├─ Review security checklist items
├─ Explain what each security check verifies
├─ Show how to verify SSL certificates, security headers
└─ Practice the security validation

Questions to answer:
├─ "What if [check X] fails? What do we do?"
├─ "Who do we contact if [issue Y]?"
├─ "How long should [task Z] take?"
└─ "What if [person] is unavailable?"
```text

---

**3. Deployment Day Timeline Walkthrough (15 min)**

**Team Exercise: Simulate Deployment**

```text
Facilitator: Deployment Lead
Props: Dashboard screenshots, alert samples

Timeline Simulation:

T-30m (30 min before launch):
├─ Facilitator: "Pre-flight check starting"
├─ SRE: "Dashboard live, all green, standing by"
├─ Ops: "Green stack provisioned and ready"
├─ Eng: "All tests passing, code frozen"
└─ Security: "Security audit passed"

T+0 (Deployment starts):
├─ Facilitator: "Initiating Green deployment"
├─ Ops: "Green stack deployment in progress..."
└─ Monitor: (simulate 5 min delay) "Green stack ready"

T+15m (10% traffic migration):
├─ Facilitator: "Moving 10% traffic to Green"
├─ SRE: "Monitoring 10% traffic... [reading fake metrics]"
├─ Facilitator: "Error rate: 0.3%, Latency: 45ms. All good!"
└─ Facilitator: "Decision: Proceed to 50%"

T+45m (50% traffic migration):
├─ Facilitator: "Moving 50% traffic to Green"
├─ SRE: "Monitoring... [reading fake metrics]"
├─ Facilitator: "Error rate: 0.05%, Latency: 48ms. Excellent!"
└─ Facilitator: "Decision: Proceed to 100%"

T+2h (Stability check):
├─ Facilitator: "1 hour at 100%... All green!"
├─ Facilitator: "✅ Deployment successful"
└─ Ops: "Decommissioning Blue stack"

Questions during simulation:
├─ "What if error rate spiked to 2% at T+30m?"
├─ "What if latency jumped to 800ms at T+1h?"
├─ "What if someone reports an issue after T+2h?"
```text

---

**4. Incident Response Practice (5 min)**

**Scenario: Error Rate Spike**

```text
Scenario Setup:
├─ Time: T+30 minutes into deployment (10% traffic on Green)
├─ Alert: "Error rate spike: 2.1% (target: <1%)"
├─ Sentry shows: "Session validation timeout errors (60% of errors)"

Team Response (each person answers):

SRE Lead:
└─ "I'm checking the database metrics... replication lag is 500ms, 
   that's over our 100ms threshold. Likely cause: database under load."

Ops:
└─ "I'm checking database connection pool... 18/20 connections in use.
   We can increase to 30 connections quickly."

Deployment Lead:
└─ "SRE, can we increase connection pool without risk?"

SRE:
└─ "Yes, it's a configuration change, should be instant."

Deployment Lead:
└─ "Ops, increase connection pool to 30, let's monitor for 5 minutes."

[5 minute simulation]

SRE:
└─ "Error rate down to 0.4%, latency normalized. We're good to continue."

Deployment Lead:
└─ "Great! Posting to #ops: 'Error rate spike resolved by increasing
   DB connection pool. Monitoring continues. Proceeding as planned.'"

Facilitator:
└─ Questions: "What if connection pool increase didn't help?"
           "What if error rate continued rising?"
           "When would we decide to rollback?"
```text

---

**Q&A Session (5 min)**

```text
Open forum for questions:
├─ Unclear procedures?
├─ Role confusion?
├─ What-if scenarios?
├─ Concerns about readiness?
└─ Practice requests?

Document answers and create FAQ:
└─ Share with team before deployment day
```text

---

---

## Pre-Deployment Briefing Agenda

**Duration:** 1 hour (D-1)  
**Attendees:** All deployment team members  

```text
5 min:  Welcome & Agenda
10 min: Deployment Goals & Success Criteria
15 min: Overview of Blue-Green Strategy
15 min: Review of Roles & Responsibilities
10 min: Q&A
5 min:  Team Confidence Check ("How confident are you: 1-10?")

Minimum confidence: 7/10 for all team members
If lower: Address concerns before deployment day
```text

---

## Training Completion Checklist

By the end of training, each team member should be able to:

**All Team Members**
- [ ] Understand blue-green deployment strategy
- [ ] Know your assigned role
- [ ] Understand deployment timeline
- [ ] Know decision points and criteria
- [ ] Understand escalation paths

**SRE / Ops**
- [ ] Navigate monitoring dashboards
- [ ] Identify critical alerts
- [ ] Respond to common incident scenarios
- [ ] Execute rollback procedure
- [ ] Verify post-deployment success

**Engineering**
- [ ] Understand code freeze requirements
- [ ] Know how to respond to code-related alerts
- [ ] Understand hotfix procedures
- [ ] Prepare for post-incident analysis
- [ ] Review runbook for edge cases

**All Team Members**
- [ ] Know communication channels
- [ ] Understand what to communicate and when
- [ ] Confident in your role
- [ ] Ready to deploy

---

## Practice & Preparation

### Pre-Deployment Week Tasks

**D-7 (Code Freeze Day)**
```text
Deployment Lead:
├─ Confirm team availability for D+0
├─ Schedule final briefing (D-1)
└─ Verify all tools access

SRE Lead:
├─ Run dashboard health checks
├─ Test alert notification channels
├─ Verify monitoring is fully configured
└─ Practice accessing logs/metrics

Ops:
├─ Verify Green stack provisioning process
├─ Test database failover procedure
├─ Verify backup restoration procedure
└─ Document any changes to procedures

Engineering:
├─ Finalize any pending PRs
├─ Run full test suite
├─ Document known limitations
└─ Prepare runbook updates

Security:
├─ Complete security audit
├─ Verify security monitoring
├─ Document security sign-off
└─ Prepare incident response plan
```text

---

## Success Metrics

Deployment is considered successful when:

✅ **Immediate (T+8h)**
- Zero rollbacks executed
- Error rate <0.1%
- Latency within SLA
- Zero data loss
- Team confidence high

✅ **Short-term (D+7)**
- 99.95% uptime
- Error rate <0.05%
- Performance stable
- Zero security incidents
- Retrospective insights documented

---

## Resources & Documentation

**Required Reading Before Training:**
- [Phase 12 Production Deployment Plan](PHASE12-PRODUCTION-DEPLOYMENT.md)
- [Deployment Checklist](PHASE12-DEPLOYMENT-CHECKLIST.md)
- [Monitoring Setup](PHASE12-MONITORING-SETUP.md)

**During Deployment:**
- Deployment dashboard (bookmarked)
- Runbooks (printed/digital)
- Communication templates (Slack)
- Contact list (all team members)

**After Deployment:**
- Incident reports (if any)
- Retrospective notes
- Updated procedures
- Lessons learned doc

---

**Last Updated:** 2026-12-03  
**Next Review:** 2026-12-10  
**Status:** Ready for Delivery
