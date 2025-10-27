# Production Readiness Audit Framework

**Version:** 1.0
**Last Updated:** 2025-10-26
**Service:** Production Readiness Audit (P0 Consulting)

---

## Overview

This framework guides the execution of comprehensive production readiness audits. Use this checklist to ensure consistent, thorough assessments across all client engagements.

**Audit Packages:**
- **Basic:** 5 key areas, ~6 hours, 10-page report
- **Standard:** All 8 areas, ~12 hours, 20-page report
- **Premium:** All 8 areas + roadmap, ~20 hours, 35-40 page report

---

## Assessment Scoring System

### Overall Readiness Score

**Calculation:**
- Each of 8 areas scored 0-100
- Overall score = Average of all 8 areas
- Weight critical findings heavily (each critical = -10 points from area score)

**Score Interpretation:**
- **90-100:** Production Ready (green) - Minor optimizations only
- **75-89:** Mostly Ready (yellow) - Some issues to address before scale
- **60-74:** Needs Work (orange) - Multiple critical issues, delay launch recommended
- **Below 60:** Not Ready (red) - Significant risks, launch will likely fail

### Finding Severity Levels

**Critical (Red):**
- **Impact:** Will cause outage, data loss, or security breach
- **Timeline:** Fix immediately (before launch)
- **Examples:** No database backups, hardcoded secrets, no error handling
- **Report Weight:** -10 points from area score per critical finding

**High (Orange):**
- **Impact:** Will cause significant problems under load or at scale
- **Timeline:** Fix within 1-2 weeks
- **Examples:** Missing indexes, no rate limiting, poor autoscaling config
- **Report Weight:** -5 points from area score per high finding

**Medium (Yellow):**
- **Impact:** Performance degradation or operational friction
- **Timeline:** Fix within 1 month
- **Examples:** Suboptimal caching, verbose logging, manual deployments
- **Report Weight:** -2 points from area score per medium finding

**Low (Blue):**
- **Impact:** Best practice violations, technical debt
- **Timeline:** Address opportunistically
- **Examples:** Code duplication, missing comments, unused dependencies
- **Report Weight:** -1 point from area score per low finding

---

## Area 1: Infrastructure Resilience

**Goal:** Ensure application survives hardware failures, traffic spikes, and regional outages.

### Checklist

#### Auto-Scaling Configuration
- [ ] **Horizontal autoscaling configured** (ECS Service, K8s HPA, EC2 ASG)
  - ❌ Critical: No autoscaling → crashes under traffic spikes
  - ⚠️ High: Autoscaling exists but thresholds too high (CPU >80% trigger)
  - ✓ Good: Autoscaling at 60-70% CPU/memory with min 2 instances

- [ ] **Vertical limits set** (CPU/memory limits in containers)
  - ❌ Critical: No limits → one service can kill entire node
  - ⚠️ High: Limits too high (requesting more than available)
  - ✓ Good: Limits = 80% of requests, room for bursts

- [ ] **Min instance count ≥ 2** (high availability)
  - ❌ Critical: Single instance → downtime during deploys
  - ✓ Good: 2+ instances across AZs

#### Failover & Redundancy
- [ ] **Multi-AZ deployment** (database, load balancer, compute)
  - ❌ Critical: Single AZ → regional outage = total downtime
  - ⚠️ High: Some components multi-AZ, others single
  - ✓ Good: All critical components multi-AZ

- [ ] **Database replication** (read replicas, multi-AZ RDS)
  - ❌ Critical: Single database instance → SPOF
  - ⚠️ High: Multi-AZ but no read replicas (performance bottleneck)
  - ✓ Good: Multi-AZ primary + read replicas

- [ ] **Load balancer health checks** (proper endpoints)
  - ❌ Critical: No health checks → traffic sent to dead instances
  - ⚠️ High: Health check = HTTP 200 on / (not real health)
  - ✓ Good: Health endpoint checks database, dependencies

#### Backup & Disaster Recovery
- [ ] **Automated database backups** (daily minimum)
  - ❌ Critical: No backups → data loss = business death
  - ⚠️ High: Backups exist but not tested (restore untested)
  - ✓ Good: Daily backups + monthly restore tests

- [ ] **Backup retention policy** (30+ days recommended)
  - ⚠️ High: <7 day retention → can't recover from delayed issues
  - ✓ Good: 30+ days, point-in-time recovery available

- [ ] **Disaster recovery plan** (RTO/RPO documented)
  - ⚠️ High: No DR plan → guessing during incident
  - ✓ Good: DR plan documented, RTO <4 hours, RPO <1 hour

- [ ] **Infrastructure as Code** (Terraform, CDK, CloudFormation)
  - ⚠️ High: Manual setup → can't rebuild quickly
  - ⚠️ Medium: IaC exists but not complete (some manual steps)
  - ✓ Good: Complete IaC, can rebuild from scratch

#### Single Points of Failure
- [ ] **Identify SPOFs** (draw architecture diagram, circle SPOFs)
  - ❌ Critical: Single database, single load balancer, single region
  - ⚠️ High: Critical path has no redundancy
  - ✓ Good: All critical components redundant

**Red Flags:**
- Single instance of anything critical
- No failover tested in last 6 months
- Manual recovery procedures (not automated)
- Backups older than 7 days
- No multi-region strategy for global app

**Area Score Calculation:**
- Start at 100
- Subtract severity points for each finding
- Minimum score: 0

---

## Area 2: Security Posture

**Goal:** Prevent data breaches, unauthorized access, and common vulnerabilities.

### Checklist

#### Secrets Management
- [ ] **No hardcoded secrets** (scan codebase for API keys, passwords)
  - ❌ Critical: Hardcoded secrets in code → public GitHub = breach
  - ⚠️ High: Secrets in environment variables (better but not encrypted)
  - ✓ Good: Secrets in vault (AWS Secrets Manager, HashiCorp Vault)

- [ ] **Secret rotation** (automated key rotation)
  - ⚠️ High: Secrets never rotated → compromised key = permanent breach
  - ✓ Good: Auto-rotation every 90 days

- [ ] **Least privilege access** (IAM roles, not root keys)
  - ❌ Critical: Using AWS root account keys → total account compromise
  - ⚠️ High: Over-permissioned roles (admin everywhere)
  - ✓ Good: Fine-grained IAM with MFA

#### Authentication & Authorization
- [ ] **Secure authentication** (bcrypt/Argon2 for passwords, OAuth)
  - ❌ Critical: Plain text passwords → breach = all accounts compromised
  - ❌ Critical: Weak hashing (MD5, SHA1) → easily cracked
  - ✓ Good: Bcrypt/Argon2 + salt, or OAuth/SAML

- [ ] **Session management** (secure tokens, expiration)
  - ❌ Critical: No session expiration → stolen token = permanent access
  - ⚠️ High: Long expiration (>24 hours without refresh)
  - ✓ Good: Short-lived tokens + refresh tokens, HttpOnly cookies

- [ ] **Authorization checks** (server-side validation)
  - ❌ Critical: Client-side only auth → bypass via dev tools
  - ❌ Critical: Missing authorization on API endpoints
  - ✓ Good: Server-side auth on every protected route/API

- [ ] **Multi-factor authentication** (for admin accounts minimum)
  - ⚠️ High: No MFA on admin accounts → phishing = breach
  - ✓ Good: MFA required for admin, optional for users

#### API Security
- [ ] **Rate limiting** (prevent brute force, DDoS)
  - ❌ Critical: No rate limiting → account takeover via brute force
  - ⚠️ High: Rate limiting too high (1000 req/min = ineffective)
  - ✓ Good: Aggressive rate limiting (10-100 req/min per IP)

- [ ] **Input validation** (prevent SQL injection, XSS)
  - ❌ Critical: No input validation → SQL injection, XSS
  - ⚠️ High: Client-side validation only (easily bypassed)
  - ✓ Good: Server-side validation + parameterized queries

- [ ] **CORS configuration** (not wide open)
  - ⚠️ High: CORS = `*` (any origin) → CSRF attacks
  - ✓ Good: Explicit allowed origins

#### HTTPS & TLS
- [ ] **HTTPS enforced** (redirect HTTP → HTTPS)
  - ❌ Critical: HTTP only → man-in-the-middle attacks
  - ⚠️ High: HTTPS available but not enforced
  - ✓ Good: HTTP redirects to HTTPS, HSTS enabled

- [ ] **TLS version** (1.2+ only, no SSL/TLS 1.0)
  - ⚠️ High: TLS 1.0/1.1 enabled → vulnerable to BEAST/POODLE
  - ✓ Good: TLS 1.2+ only, strong cipher suites

#### Dependency Vulnerabilities
- [ ] **Dependency scanning** (Snyk, npm audit, Dependabot)
  - ⚠️ High: No scanning → running known vulnerabilities
  - ⚠️ Medium: Scanning but not acting on findings
  - ✓ Good: Automated scanning + auto-fix for critical CVEs

- [ ] **Outdated dependencies** (check package versions)
  - ⚠️ High: Dependencies >2 years old → known CVEs
  - ⚠️ Medium: Dependencies 6-24 months old
  - ✓ Good: Dependencies <6 months old

#### OWASP Top 10 Compliance
- [ ] **Check for:** Injection, Broken Auth, Sensitive Data Exposure, XXE, Broken Access Control, Security Misconfiguration, XSS, Insecure Deserialization, Using Components with Known Vulnerabilities, Insufficient Logging & Monitoring
  - Use OWASP ZAP or Burp Suite for automated scan
  - Critical = any OWASP Top 10 vulnerability found

**Red Flags:**
- Hardcoded secrets anywhere
- Plain text or weak password hashing
- No rate limiting on login/API
- HTTP instead of HTTPS
- Admin panel with no MFA
- SQL queries with string concatenation (not parameterized)

---

## Area 3: Performance & Scalability

**Goal:** Ensure application performs well under load and scales efficiently.

### Checklist

#### Database Performance
- [ ] **Query optimization** (no N+1 queries, proper indexes)
  - ❌ Critical: N+1 queries in hot paths → 100x slower under load
  - ⚠️ High: Missing indexes on frequently queried columns
  - ⚠️ Medium: Full table scans on large tables
  - ✓ Good: Indexes on all foreign keys + frequently queried columns

- [ ] **Connection pooling** (prevent connection exhaustion)
  - ❌ Critical: No pooling → connection limit hit = app crash
  - ⚠️ High: Pool size too small (connections exhausted under load)
  - ✓ Good: Pool size = 2-4x expected concurrent requests

- [ ] **Database size vs instance** (not at 80%+ capacity)
  - ⚠️ High: Database >80% capacity → slow writes
  - ✓ Good: <70% capacity with growth runway

#### Caching Strategy
- [ ] **Application-level caching** (Redis, Memcached)
  - ⚠️ High: No caching → every request hits database
  - ⚠️ Medium: Caching exists but low hit rate (<50%)
  - ✓ Good: 70%+ cache hit rate on reads

- [ ] **CDN for static assets** (CloudFront, Cloudflare)
  - ⚠️ High: No CDN → slow page loads globally
  - ⚠️ Medium: CDN exists but not optimized (low TTL)
  - ✓ Good: CDN with aggressive caching (images, CSS, JS)

- [ ] **Cache invalidation strategy** (prevent stale data)
  - ⚠️ High: No invalidation → stale data shown indefinitely
  - ⚠️ Medium: Manual invalidation (error-prone)
  - ✓ Good: Automatic invalidation on updates

#### Frontend Performance
- [ ] **Bundle size** (<500KB ideal, <1MB acceptable)
  - ⚠️ High: >2MB bundle → 10+ second load on mobile
  - ⚠️ Medium: 1-2MB bundle → slow on 3G
  - ✓ Good: <500KB with code splitting

- [ ] **Image optimization** (compressed, responsive sizes)
  - ⚠️ High: Uncompressed images (>1MB each) → slow loads
  - ⚠️ Medium: Single size for all devices → wasted bandwidth
  - ✓ Good: WebP/AVIF, responsive sizes, lazy loading

- [ ] **Lazy loading** (images, routes, components)
  - ⚠️ Medium: No lazy loading → large initial bundle
  - ✓ Good: Lazy load below-fold images + route-based code splitting

#### API Response Times
- [ ] **P95 latency** (<500ms for API, <3s for pages)
  - ❌ Critical: P95 >5s → users abandoning
  - ⚠️ High: P95 1-5s → slow, frustrating
  - ⚠️ Medium: P95 500ms-1s → acceptable but improvable
  - ✓ Good: P95 <500ms

- [ ] **Database query times** (track slow queries)
  - ⚠️ High: Queries >1s common → performance bottleneck
  - ⚠️ Medium: Queries 100ms-1s → optimize
  - ✓ Good: Most queries <100ms

#### Load Testing
- [ ] **Load tested to 2-5x expected traffic** (K6, JMeter, Locust)
  - ❌ Critical: Never load tested → unknown breaking point
  - ⚠️ High: Load tested but broke at 1.5x traffic
  - ✓ Good: Handles 5x traffic with <10% error rate

- [ ] **Stress test results** (find breaking point)
  - ⚠️ Medium: Breaking point unknown → can't capacity plan
  - ✓ Good: Know exactly what traffic level causes failure

**Red Flags:**
- No database indexes on foreign keys
- No caching strategy
- >2MB JavaScript bundle
- Never load tested
- Queries taking >1 second
- No CDN for global users

---

## Area 4: Monitoring & Observability

**Goal:** Know when things break and why.

### Checklist

#### Error Tracking
- [ ] **Error monitoring** (Sentry, Rollbar, Bugsnag)
  - ❌ Critical: No error tracking → silent failures, user frustration
  - ⚠️ High: Errors tracked but not alerted on
  - ✓ Good: Error tracking + alerts for error rate spikes

- [ ] **Error grouping** (not every error instance individually)
  - ⚠️ Medium: 1000 alerts for same error → noise
  - ✓ Good: Grouped by error type, stack trace

- [ ] **Stack traces** (full context for debugging)
  - ⚠️ High: No stack traces → impossible to debug
  - ✓ Good: Full stack traces + source maps for minified code

#### Logging
- [ ] **Structured logging** (JSON format, not plain text)
  - ⚠️ Medium: Unstructured logs → hard to query
  - ✓ Good: JSON logs with consistent fields (timestamp, level, context)

- [ ] **Log aggregation** (CloudWatch, Datadog, ELK)
  - ⚠️ High: Logs on individual servers → can't see system-wide issues
  - ✓ Good: Centralized logging with search

- [ ] **Log levels used correctly** (ERROR, WARN, INFO, DEBUG)
  - ⚠️ Medium: Everything logged as INFO → can't filter
  - ⚠️ Medium: Excessive DEBUG logging in production → high costs
  - ✓ Good: Appropriate levels, DEBUG off in production

- [ ] **Log retention** (30+ days for investigation)
  - ⚠️ Medium: <7 day retention → can't investigate older issues
  - ✓ Good: 30-90 days retention

#### Metrics & Dashboards
- [ ] **Business metrics** (signups, purchases, key user actions)
  - ⚠️ High: Only technical metrics → can't correlate with business impact
  - ✓ Good: Track key business metrics alongside technical

- [ ] **Technical metrics** (request rate, error rate, latency, saturation)
  - ❌ Critical: No metrics → flying blind
  - ⚠️ High: Metrics collected but not visualized
  - ✓ Good: Dashboards for all key metrics (USE/RED method)

- [ ] **Custom dashboards** (not just defaults)
  - ⚠️ Medium: Default dashboards only → miss app-specific issues
  - ✓ Good: Custom dashboards for critical workflows

#### Alerting
- [ ] **Alert on key metrics** (error rate, latency P95, disk space)
  - ❌ Critical: No alerts → discover outages via customer complaints
  - ⚠️ High: Alerts exist but trigger too late (already down)
  - ✓ Good: Proactive alerts (before users impacted)

- [ ] **Alert thresholds** (not too noisy, not too quiet)
  - ⚠️ High: Alert fatigue (100+ alerts/day) → ignored
  - ⚠️ Medium: Too quiet → miss issues
  - ✓ Good: 0-5 alerts/day, all actionable

- [ ] **On-call rotation** (who responds to 3am alerts?)
  - ⚠️ High: No on-call → incidents wait until morning
  - ✓ Good: Clear on-call rotation with escalation

#### Distributed Tracing (Microservices)
- [ ] **Tracing implemented** (Jaeger, Zipkin, DataDog APM)
  - ⚠️ High: Microservices with no tracing → can't debug cross-service issues
  - ✓ Good: Distributed tracing with <10% sampling

**Red Flags:**
- No error tracking at all
- Logs scattered across servers (not aggregated)
- No alerts configured
- Alerts ignored due to noise
- Can't trace request across services
- Discovering outages from customers

---

## Area 5: Deployment & Release

**Goal:** Deploy safely without downtime or rollback chaos.

### Checklist

#### CI/CD Pipeline
- [ ] **Automated CI/CD** (GitHub Actions, GitLab CI, Jenkins)
  - ❌ Critical: Manual deployments → human error, slow releases
  - ⚠️ High: CI exists but not CD (manual deploy step)
  - ✓ Good: Fully automated from merge → production

- [ ] **Automated tests in CI** (unit, integration, E2E)
  - ❌ Critical: No tests → regressions reach production
  - ⚠️ High: Tests exist but not in CI (forgotten)
  - ✓ Good: Tests block merge/deploy on failure

- [ ] **Build once, deploy everywhere** (same artifact for dev/staging/prod)
  - ⚠️ High: Rebuild for each environment → inconsistencies
  - ✓ Good: Same Docker image/binary for all environments

#### Deployment Strategy
- [ ] **Zero-downtime deployments** (rolling, blue-green, canary)
  - ❌ Critical: Full downtime during deploys → customer impact
  - ⚠️ High: Brief downtime (30s-2min) → poor UX
  - ✓ Good: Zero downtime with rolling or blue-green

- [ ] **Health checks during deploy** (don't route to unhealthy instances)
  - ❌ Critical: New instances receive traffic immediately → errors
  - ✓ Good: Health checks pass before receiving traffic

- [ ] **Database migrations** (backwards compatible)
  - ❌ Critical: Breaking migrations → rollback impossible
  - ⚠️ High: Migrations run manually → forgotten or wrong order
  - ✓ Good: Automated, backwards-compatible migrations

#### Rollback Strategy
- [ ] **Fast rollback** (<5 minutes to previous version)
  - ❌ Critical: No rollback plan → stuck with broken deploy
  - ⚠️ High: Rollback takes 30+ minutes → extended outage
  - ✓ Good: One-click rollback <5 minutes

- [ ] **Database rollback plan** (migrations reversible)
  - ❌ Critical: Irreversible migrations → can't rollback code
  - ⚠️ High: Manual database rollback → error-prone
  - ✓ Good: Automated migration rollback scripts

#### Feature Flags
- [ ] **Feature flags for risky changes** (LaunchDarkly, custom)
  - ⚠️ High: No feature flags → all-or-nothing deploys
  - ✓ Good: Feature flags for new features, gradual rollout

- [ ] **Kill switches** (disable features without deploy)
  - ⚠️ Medium: Can't disable broken feature without rollback
  - ✓ Good: Feature flags act as kill switches

#### Environment Parity
- [ ] **Dev/staging/prod similar** (same versions, config)
  - ⚠️ High: Dev != prod → "works on my machine" bugs
  - ✓ Good: Infrastructure as Code ensures parity

**Red Flags:**
- Manual deployments via SSH/FTP
- No rollback plan
- Database migrations break backwards compatibility
- Never test in staging (deploy straight to prod)
- Downtime during every deploy
- No automated tests

---

## Area 6: Data Integrity & Consistency

**Goal:** Prevent data loss, corruption, or inconsistency.

### Checklist

#### Backup Testing
- [ ] **Restore tested** (monthly minimum)
  - ❌ Critical: Backups never tested → may be corrupted/incomplete
  - ⚠️ High: Tested once 6+ months ago → drift may have broken them
  - ✓ Good: Monthly automated restore tests

- [ ] **Backup monitoring** (verify backups succeeded)
  - ⚠️ High: Backups failing silently → no data when needed
  - ✓ Good: Alerts on backup failures

#### Database Constraints
- [ ] **Foreign key constraints** (enforce referential integrity)
  - ⚠️ High: No FK constraints → orphaned records
  - ✓ Good: All relationships have FK constraints

- [ ] **NOT NULL on critical columns** (prevent missing data)
  - ⚠️ Medium: Nullable columns that should never be null
  - ✓ Good: NOT NULL + defaults where appropriate

- [ ] **Unique constraints** (prevent duplicates)
  - ⚠️ Medium: Duplicate data allowed → business logic breaks
  - ✓ Good: UNIQUE constraints on natural keys

#### Data Validation
- [ ] **Input validation** (type, range, format)
  - ❌ Critical: No validation → corrupt data in database
  - ⚠️ High: Client-side only → easily bypassed
  - ✓ Good: Server-side + database constraints

- [ ] **Business rule validation** (e.g., order total = sum of items)
  - ⚠️ High: No validation → inconsistent data
  - ✓ Good: Validation at application + database level

#### Transaction Handling
- [ ] **ACID transactions** (all-or-nothing operations)
  - ❌ Critical: No transactions → partial updates on failure
  - ⚠️ High: Transactions not used for multi-step operations
  - ✓ Good: Transactions wrap all multi-step critical operations

- [ ] **Race condition prevention** (optimistic locking, SELECT FOR UPDATE)
  - ⚠️ High: Concurrent updates can overwrite each other
  - ✓ Good: Version columns or locks prevent conflicts

#### Data Retention
- [ ] **Retention policy** (how long to keep data)
  - ⚠️ Medium: No policy → data grows forever (cost + compliance risk)
  - ✓ Good: Documented retention policy + automated cleanup

- [ ] **Soft deletes** (for critical data)
  - ⚠️ Medium: Hard deletes → can't recover from mistakes
  - ✓ Good: Soft deletes (deleted_at column) for important records

**Red Flags:**
- Backups never tested
- No database constraints (FKs, NOT NULL, UNIQUE)
- No transactions for multi-step operations
- Race conditions possible on critical operations
- Hard deletes on financial/user data

---

## Area 7: Cost Optimization

**Goal:** Don't waste money on over-provisioned or unused resources.

### Checklist

#### Compute Over-Provisioning
- [ ] **Right-sized instances** (CPU/memory utilization 40-70%)
  - ⚠️ High: <20% utilization → wasting money
  - ⚠️ Medium: >80% utilization → at risk of performance issues
  - ✓ Good: 40-70% utilization with autoscaling

- [ ] **Spot instances** (for non-critical workloads)
  - ⚠️ Medium: All on-demand instances → 60-90% more expensive
  - ✓ Good: Spot for dev/staging, CI/CD, batch jobs

#### Storage Optimization
- [ ] **S3 lifecycle policies** (move to cheaper tiers)
  - ⚠️ Medium: All objects in Standard tier forever → expensive
  - ✓ Good: Glacier for archives, Intelligent-Tiering for unknown

- [ ] **Unused volumes** (detached EBS, old snapshots)
  - ⚠️ Medium: Zombie resources → wasted $50-500/month
  - ✓ Good: Automated cleanup of detached volumes

#### Database Costs
- [ ] **Right-sized database** (not over-provisioned)
  - ⚠️ High: db.m5.4xlarge for 1GB database → 10x too expensive
  - ✓ Good: Instance size matches actual usage

- [ ] **Reserved instances** (for predictable workloads)
  - ⚠️ Medium: On-demand only → 40% more expensive
  - ✓ Good: RIs for baseline load, on-demand for spikes

#### Network Costs
- [ ] **NAT Gateway usage** (expensive for high traffic)
  - ⚠️ Medium: All traffic through NAT → $500+/month
  - ✓ Good: VPC endpoints for AWS services (no NAT needed)

- [ ] **Data transfer** (cross-region, cross-AZ)
  - ⚠️ Medium: Unnecessary cross-region transfers → high costs
  - ✓ Good: Same-region for most traffic

#### Monitoring Costs
- [ ] **Log retention** (not storing logs forever)
  - ⚠️ Medium: Unlimited retention → $100s in CloudWatch costs
  - ✓ Good: 30-90 days, archive to S3 if needed

- [ ] **Metric cardinality** (not tracking every unique value)
  - ⚠️ High: High-cardinality metrics (user IDs) → $1000s/month
  - ✓ Good: Low-cardinality metrics, sample high-cardinality

#### Budget Alerts
- [ ] **Cost monitoring** (budget alerts configured)
  - ⚠️ Medium: No visibility → surprise bills
  - ✓ Good: Daily/weekly budget alerts, cost allocation tags

**Red Flags:**
- Instances at <20% CPU utilization
- No lifecycle policies on S3
- Hundreds of unattached EBS volumes
- All on-demand instances (no RIs or Spot)
- No cost monitoring or alerts
- Logs retained forever

**Typical Savings:** 30-40% reduction possible through optimization

---

## Area 8: Compliance Readiness

**Goal:** Meet regulatory requirements (GDPR, HIPAA, SOC2, PCI-DSS).

### Checklist

#### GDPR (if EU users)
- [ ] **Data privacy policy** (public, understandable)
  - ⚠️ High: No privacy policy → GDPR violation (fines)
  - ✓ Good: Clear privacy policy, cookie consent

- [ ] **Right to deletion** (user can request data deletion)
  - ❌ Critical: Can't delete user data → GDPR violation
  - ✓ Good: Self-service deletion or request process

- [ ] **Data portability** (export user data)
  - ⚠️ High: Can't export data → GDPR violation
  - ✓ Good: User can download their data (JSON/CSV)

- [ ] **Consent management** (opt-in for data processing)
  - ⚠️ High: Assumed consent → GDPR violation
  - ✓ Good: Explicit opt-in, granular consent

- [ ] **Data encryption** (at rest and in transit)
  - ❌ Critical: Unencrypted PII → GDPR violation + breach risk
  - ✓ Good: Encryption at rest (AES-256), in transit (TLS)

#### HIPAA (if health data)
- [ ] **BAA with vendors** (AWS, Datadog, etc. must sign BAA)
  - ❌ Critical: No BAA → HIPAA violation
  - ✓ Good: BAA signed with all vendors handling PHI

- [ ] **Audit logging** (who accessed what PHI)
  - ❌ Critical: No audit logs → can't prove compliance
  - ✓ Good: Comprehensive audit logs, tamper-proof

- [ ] **Access controls** (least privilege, role-based)
  - ❌ Critical: Everyone can access PHI → violation
  - ✓ Good: Role-based access, MFA required

#### SOC2 (if enterprise SaaS)
- [ ] **Access logs** (track who accessed what)
  - ⚠️ High: No access logging → can't pass SOC2
  - ✓ Good: Comprehensive access logs for all systems

- [ ] **Change management** (documented change process)
  - ⚠️ High: Ad-hoc changes → SOC2 failure
  - ✓ Good: Documented approval process for changes

- [ ] **Vendor management** (assess subprocessor security)
  - ⚠️ Medium: No vendor assessment → SOC2 gap
  - ✓ Good: Annual vendor security reviews

#### PCI-DSS (if payment card data)
- [ ] **No card data storage** (use Stripe, not store cards)
  - ❌ Critical: Storing card numbers → PCI-DSS scope nightmare
  - ✓ Good: Tokenization (Stripe), never touch card data

- [ ] **Network segmentation** (isolate payment systems)
  - ⚠️ High: Payment systems on same network → PCI-DSS violation
  - ✓ Good: Separate VPC/network for payment processing

**Red Flags:**
- Storing EU user data without privacy policy
- No data deletion capability
- Storing credit card numbers in database
- No audit logging for sensitive data access
- No BAA with AWS (if HIPAA)
- No encryption for PII/PHI

**Note:** Audit provides technical checklist, not legal compliance certification. Client should consult compliance experts.

---

## Tech Stack-Specific Considerations

### React/Next.js Applications
- Check for: Client-side secrets, large bundle sizes, missing server-side validation, no SSR for SEO-critical pages, improper use of useEffect (infinite loops)

### Node.js APIs
- Check for: Blocking operations in event loop, no clustering, memory leaks (EventEmitters), unhandled promise rejections, callback hell

### Python (Django/Flask/FastAPI)
- Check for: DEBUG=True in production, no gunicorn/uwsgi (using dev server), synchronous I/O blocking workers, no connection pooling

### AWS Infrastructure
- Check for: Security groups wide open (0.0.0.0/0), public S3 buckets, no VPC, over-provisioned instances, no CloudWatch alarms

### Kubernetes/EKS
- Check for: No resource limits, no liveness/readiness probes, no HPA, secrets in ConfigMaps (not Secrets), no network policies

### Databases
- **PostgreSQL:** Check for: No indexes on foreign keys, no connection pooling, VACUUM not running, no replication lag monitoring
- **MongoDB:** Check for: No indexes, large documents (>16MB), no sharding plan, no oplog
- **MySQL:** Check for: No slow query log, InnoDB buffer pool too small, no replication

### Serverless (Lambda)
- Check for: Cold starts >3s, no provisioned concurrency for critical functions, no timeout configuration, no dead letter queues

---

## Audit Execution Workflow

### Day 1: Discovery Call (30 min)
1. Understand business context (industry, users, revenue)
2. Identify biggest concerns (recent incidents, upcoming scale events)
3. Confirm access (read-only code, infra, monitoring)
4. Set expectations (deliverables, timeline)
5. Ask about compliance needs

### Days 2-4: Analysis
1. **Start with architecture** (draw diagram, identify SPOFs)
2. **Work through 8 areas systematically** (use this checklist)
3. **Document findings in real-time** (don't wait until end)
4. **Screenshot evidence** (slow queries, missing configs, etc.)
5. **Prioritize as you go** (Critical, High, Medium, Low)

### Days 5-6: Report Creation
1. **Use REPORT_TEMPLATE.md** (populate findings)
2. **Create risk matrix** (visual severity overview)
3. **Write executive summary** (non-technical, business impact focus)
4. **Write technical deep-dive** (engineer-friendly, actionable)
5. **Estimate effort** (hours/days per fix)

### Day 6: Delivery
1. **Record video walkthrough** (Loom, 30-90 min depending on package)
2. **Deliver report** (PDF via Fiverr + email)
3. **Schedule delivery call** (Standard/Premium packages)
4. **Present findings** (highlight critical first)
5. **Answer questions** (implementation approach)
6. **Offer implementation services** (20% discount, soft sell)

### Days 7+: Follow-Up Support
1. **Respond to questions** (<4 hours for Premium, <24 hours for others)
2. **Provide second opinions** (on their fix approaches)
3. **Help prioritize** (what to tackle first given constraints)
4. **Monthly check-ins** (Premium only, track progress)

---

## Quality Assurance

### Before Delivery Checklist
- [ ] All 8 areas assessed (or 5 for Basic package)
- [ ] Every finding has severity (Critical, High, Medium, Low)
- [ ] Every finding has recommendation (what to do about it)
- [ ] Every finding has effort estimate (hours/days)
- [ ] Risk matrix completed (visual summary)
- [ ] Executive summary written (1-2 pages, non-technical)
- [ ] Overall readiness score calculated
- [ ] Video walkthrough recorded
- [ ] Typos/grammar checked
- [ ] Client-specific (not generic template language)

### Red Flags That Audit Missed Something
- Overall score >90 but client has major incidents
- No critical findings but app has never been load tested
- Glowing report but client can't scale past current traffic
- Infrastructure "ready" but single region, single database

**If score seems too high, dig deeper. Most apps have 10-20 issues.**

---

## Post-Delivery

### Cross-Sell Opportunities
- **If found infrastructure issues:** Offer AWS Setup service ($245-995)
- **If found code quality issues:** Offer Code Refactoring service ($145-695)
- **If found auth gaps:** Offer Clerk+Convex Auth service ($125-495)
- **If found containerization needed:** Offer Docker/EKS service ($125-550)
- **If found AI opportunities:** Offer AI Integration service ($150-650)

**Conversion Rate Target:** 40% of audit clients → implementation services

### Recurring Revenue
- **Quarterly Re-Audits:** Offer at $299 (track improvements, catch regressions)
- **Monthly Retainers:** Premium clients, ongoing CTO advisory ($1,500-5,000/month)

---

## Continuous Improvement

### After Each Audit
- [ ] Document new red flags encountered
- [ ] Add to tech stack-specific considerations
- [ ] Update time estimates (were 12 hours accurate for Standard?)
- [ ] Note which areas took longest (optimize checklist)
- [ ] Collect client feedback (what was most valuable?)

### Monthly Review
- Average audit score across clients (trending up/down?)
- Most common findings (create reusable content)
- Cross-sell conversion rate (target 40%)
- Client satisfaction (NPS, testimonials)

---

**Version History:**
- v1.0 (2025-10-26): Initial framework created

**Next Revision:** After 5 audits, update with learnings
