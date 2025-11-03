# Stage 7: Work Execution

**Delivering High-Quality Results Consistently**

---

## Overview

Stage 7 is where you actually deliver the work defined in your SOW. This is the heart of service delivery - transforming agreed scope into tangible results that meet or exceed client expectations.

**Purpose:**
- Execute work according to SOW specifications
- Maintain quality standards throughout
- Communicate progress proactively
- Identify and escalate risks early
- Deliver on-time, on-budget, on-quality

**When This Stage Happens:**
- After SOW signed and deposit received
- Before final delivery and client acceptance (Stage 9)
- During active project work period
- Throughout all defined project phases

**Duration:**
- Development projects: 2-15 days typical (Phase 0 → Phase 3)
- Consulting audits: 3-10 days (analysis → report → presentation)
- Varies by service type and package tier

---

## Why Work Execution Quality Matters

### The Service Delivery Equation

```
Client Satisfaction = (Quality × Communication) / Expectations
```

**Key Insight:** You can deliver perfect work but still fail if communication is poor or expectations weren't managed.

### What Excellent Execution Looks Like

**From Client Perspective:**
- "I always know where things stand"
- "Problems are caught early, not at the end"
- "The work quality exceeded my expectations"
- "Delivery was on time without last-minute rushes"
- "I felt like a partner, not just a customer"

**From Your Perspective:**
- No scope creep (SOW protects you)
- No surprises at delivery (continuous validation)
- Client approves deliverables first try
- Positive review and testimonial received
- Opportunity for upsell or recurring work

### What Poor Execution Looks Like

**Warning Signs:**
- Client asks "How's it going?" because you haven't communicated
- Discover scope ambiguity 80% through project
- Last-minute rush to meet deadline
- Client rejects deliverable as "not what I expected"
- Negative review citing communication or quality issues
- You worked 3x estimated hours due to scope creep

---

## General Execution Principles (All Services)

### Principle 1: Work to the SOW

**Rule:** The SOW defines your scope boundaries. Nothing more, nothing less.

**If client requests additional work:**
- Don't say yes immediately (even if it seems small)
- Reference SOW scope definition
- Use Stage 8 change management process
- Get written approval before proceeding
- Adjust timeline and payment accordingly

**Example:**
```
Client: "While you're refactoring, can you also add a dark mode toggle?"

You: "I'd be happy to help with that! However, adding new features
is outside the refactoring scope in our SOW. Let me send you a
change order with pricing and timeline impact. Should take about
4 hours and would extend delivery by 1 day. Sound good?"
```

### Principle 2: Communicate Proactively

**Don't wait for client to ask "How's it going?"**

**Communication Frequency:**
- **Development (multi-day):** Daily or every 2 days
- **Consulting (3-5 day):** Mid-point update + pre-delivery heads-up
- **Long projects (2+ weeks):** Weekly detailed updates

**What to Communicate:**
- Progress: What's done, what's next
- Blockers: What you need from client
- Risks: Potential delays or issues spotted
- Wins: Positive discoveries or optimizations

**Templates:** See `status-updates.md`

### Principle 3: Validate Early and Often

**Don't wait until final delivery to show work.**

**Validation Points:**
- Phase 0 completion: Get BRD approval (critical!)
- Midpoint: Share progress screenshots/demos
- Pre-delivery: "Here's what I'm delivering tomorrow"
- Final delivery: Formal handoff with acceptance criteria

**Why This Matters:**
- Catches misalignment early (cheap to fix)
- Builds client confidence (they see progress)
- Reduces revision rounds (aligned from start)
- Prevents "this isn't what I wanted" at end

### Principle 4: Document as You Go

**Don't leave documentation for the end.**

**What to Document During Work:**
- **Decisions made:** Why you chose approach A over B
- **Blockers encountered:** What slowed you down and solution
- **Deviations from plan:** Any changes from original approach
- **Client feedback:** Keep trail of approvals and requests
- **Time tracking:** Actual vs estimated (for future accuracy)

**Why This Matters:**
- Fresh in your mind (accurate documentation)
- Supports final delivery report
- Protects you in disputes (paper trail)
- Enables knowledge transfer to client team

### Principle 5: Quality Over Speed

**Never compromise quality to meet deadline.**

**If you're behind schedule:**
- Escalate risk early (don't wait until deadline)
- Propose solutions (extend timeline, reduce scope, add resources)
- Never deliver subpar work to hit date
- Better to negotiate 1-2 day extension than deliver broken work

**Quality Non-Negotiables:**
- Tests pass (100% green)
- Code/deliverables meet documented standards
- Security vulnerabilities addressed
- Documentation complete and accurate
- Acceptance criteria from SOW met

**Reference:** Service-specific quality checklists in operational frameworks

---

## Service-Specific Execution Playbooks

This directory includes detailed, day-by-day execution guides for each P0 service:

### 1. Code Refactoring Service (Vibe Code Cleanup)
**File:** `service-playbooks/code-refactoring-playbook.md`

**Service Details:**
- 3 packages: Basic ($145/2d), Standard ($345/3d), Premium ($695/5d)
- Scope: 3, 10, or 20 files refactored
- Deliverables: Refactored code, metrics report, ADRs, onboarding guide

**Playbook Includes:**
- Day-by-day Standard package execution (3 days)
- Deliverables checklist
- Quality standards (cyclomatic complexity targets)
- Common issues and solutions
- Before/after metrics tracking

**Use When:** Client orders refactoring service on Fiverr

### 2. LLM Cost Optimization Audit
**File:** `service-playbooks/llm-cost-optimization-playbook.md`

**Service Details:**
- 3 packages: Basic ($345/3d), Standard ($695/5d), Premium ($1,195/7d)
- Goal: 50-80% cost reduction
- Deliverables: Audit report, roadmap, cost model, video walkthrough

**Playbook Includes:**
- Day-by-day Standard package execution (5 days)
- 8 optimization areas analysis framework
- Deliverables checklist
- Savings calculation methodology
- Implementation guide structure

**Use When:** Client orders LLM cost audit

### 3. Production Readiness Audit
**File:** `service-playbooks/production-readiness-audit-playbook.md`

**Service Details:**
- 3 packages: Basic ($395/4d), Standard ($795/6d), Premium ($1,495/10d)
- 8 critical areas assessed
- Deliverables: Audit report, risk matrix, remediation roadmap, video

**Playbook Includes:**
- Day-by-day Standard package execution (6 days)
- 8-area assessment framework
- Severity scoring system
- Go/no-go recommendation criteria
- Report structure and templates

**Use When:** Client orders production readiness audit

---

## Communication During Execution

### Status Updates
**File:** `status-updates.md`

**Contains:**
- Weekly status email template
- Milestone completion announcement
- Progress update format
- When to send updates (frequency)
- What to include (progress, blockers, next steps)

**Use:** Copy templates and customize for your project

### Risk Escalation
**File:** `risk-escalation.md`

**Contains:**
- When to escalate to client
- How to present problems with solutions
- Timeline adjustment communication
- Example escalation messages

**Use:** When you encounter blockers, delays, or scope ambiguity

---

## Work Execution Workflow

### Pre-Execution Checklist

Before starting any work:

**SOW Validation:**
- [ ] SOW signed by both parties
- [ ] Deposit payment received and cleared
- [ ] SOW scope clearly understood
- [ ] Deliverables and acceptance criteria documented
- [ ] Timeline confirmed with client
- [ ] Change order process understood by client

**Access & Setup:**
- [ ] Repository/system access granted
- [ ] Communication channels established (Slack, email)
- [ ] Project management tool configured (if applicable)
- [ ] Shared drive for deliverables created
- [ ] Client contacts identified (technical and business)

**Requirements Gathered:**
- [ ] All information from SOW requirements section collected
- [ ] Missing information requested from client
- [ ] Assumptions documented and confirmed
- [ ] Dependencies identified and communicated

**Initial Kickoff:**
- [ ] Kickoff meeting scheduled (30-60 min)
- [ ] Agenda prepared (review SOW, confirm scope, set communication cadence)
- [ ] Client expectations confirmed
- [ ] First status update scheduled

### During Execution

**Daily Developer Habits:**
- [ ] Start day reviewing SOW scope (stay aligned)
- [ ] Track time (actual vs estimated - learn for future)
- [ ] Commit code frequently (small, working increments)
- [ ] Run tests after every change (prevent regressions)
- [ ] Document decisions in real-time (ADRs, code comments)
- [ ] Screenshot progress (for status updates or disputes)
- [ ] End day with status note (what's done, what's next, blockers)

**Communication Cadence:**
- [ ] Send status updates on schedule (see status-updates.md)
- [ ] Respond to client questions within 4 hours (business hours)
- [ ] Escalate risks immediately (see risk-escalation.md)
- [ ] Validate work at midpoint (share progress)
- [ ] Pre-announce delivery (24 hours before)

**Quality Assurance:**
- [ ] Follow service-specific quality checklist
- [ ] Run automated tests continuously
- [ ] Code/deliverables reviewed before sharing
- [ ] Acceptance criteria checked against SOW
- [ ] Documentation complete and accurate

### Post-Execution Transition

**Before Final Delivery:**
- [ ] All acceptance criteria met (per SOW)
- [ ] Quality checklist 100% complete
- [ ] Documentation finalized
- [ ] Deliverables packaged (organized, professional)
- [ ] Video walkthrough recorded (if applicable)
- [ ] Final status update sent ("delivering tomorrow")

**Handoff to Stage 9:**
- [ ] Stage 9 (Delivery & Acceptance) process begins
- [ ] Formal delivery via agreed method
- [ ] Client reviews deliverables
- [ ] Acceptance or revision requests handled
- [ ] Final payment collected

---

## Time Management & Estimation

### Accurate Estimating

**Why Estimates Matter:**
- Pricing based on time estimates
- Client expects delivery on estimated date
- Profit depends on actual vs estimated hours

**How to Estimate Accurately:**
1. **Break work into tasks** (smallest reasonable units)
2. **Estimate each task** (optimistic, realistic, pessimistic)
3. **Use realistic estimate** (not optimistic)
4. **Add buffer** (20-30% for unknowns)
5. **Track actual time** (improve future estimates)

**Common Estimation Mistakes:**
- Forgetting documentation time (20-30% of project)
- Ignoring client communication time (10-15% of project)
- Assuming perfect conditions (no blockers, no interruptions)
- Not accounting for revision rounds
- Forgetting testing and QA time

**Example: Standard Code Refactoring (10 files, 3 days)**
```
Task Breakdown:
- Initial analysis: 2 hours
- Refactoring files 1-7: 6 hours (Day 2)
- Refactoring files 8-10: 3 hours (Day 3)
- Testing: 2 hours (throughout)
- Documentation: 2 hours (Day 3)
- Metrics report: 1 hour (Day 3)
- Video walkthrough: 0.5 hour (Day 3)
- Client communication: 1 hour (throughout)
- Buffer (20%): 3.5 hours
-----------------------------------------
Total: ~21 hours over 3 days = 7 hours/day
```

### When You're Running Behind

**Escalation Timeline:**
- **Spot risk:** As soon as you realize delay is possible
- **Assess impact:** How many days delay? What's the cause?
- **Notify client:** Within 24 hours of identifying risk
- **Propose solutions:** Don't just report problem, offer options

**Options When Behind:**
1. **Extend timeline** (1-2 days, maintain quality)
2. **Reduce scope** (defer lower-priority items via change order)
3. **Add resources** (bring in help - rare for small projects)
4. **Work extra hours** (only if delay is your fault, not sustainable)

**What NOT to Do:**
- Wait until deadline to mention delay
- Deliver subpar work to hit deadline
- Work 16-hour days regularly (unsustainable)
- Ghost client when behind (communication is key)

**Reference:** See `risk-escalation.md` for communication templates

---

## Handling Common Execution Challenges

### Challenge 1: Scope Ambiguity Discovered

**Scenario:** You're 50% through and realize SOW is vague on a critical detail.

**Action:**
1. Stop work on ambiguous item
2. Document the ambiguity specifically
3. Propose 2-3 interpretation options
4. Ask client to clarify via email (written record)
5. Resume work once confirmed
6. If clarification expands scope, initiate change order

**Example:**
```
Email to Client:

Subject: Clarification Needed: Refactoring Scope

Hi [Client],

I'm making great progress on the refactoring (files 1-5 complete).
I've hit an ambiguity I want to clarify before proceeding:

SOW states "refactor up to 10 files." Does this include:
A) Only .js files in /src (excludes tests)
B) Both .js and .test.js files (counts tests toward 10)
C) All files regardless of type

I'm assuming option A (excludes tests) unless you specify otherwise.
This keeps us within scope and ensures your production code gets
maximum refactoring attention.

Let me know by EOD tomorrow so I can continue without delay.

Thanks,
[Your Name]
```

### Challenge 2: Client Unresponsive (Blocking You)

**Scenario:** You need information/access from client to proceed. They're not responding.

**Escalation Path:**
- **Attempt 1 (Day 0):** Polite email request
- **Attempt 2 (Day 1):** Follow-up email (slightly more urgent)
- **Attempt 3 (Day 2):** Email + Fiverr message (reach multiple channels)
- **Pause Work (Day 3):** Formal notification that timeline is paused

**Day 3 Pause Email:**
```
Subject: Project Paused - Awaiting Required Information

Hi [Client],

I've attempted to reach you 3 times (see emails below) regarding
[specific information needed]. Without this, I cannot proceed with
the work outlined in our SOW.

As of today, I'm pausing the project timeline. Once you provide
[information], I'll resume immediately and update the delivery date
accordingly (original timeline + days paused).

Your SOW states you will "respond to clarifying questions within 24
hours." I'm here and ready to work as soon as you're able to respond.

Looking forward to getting back on track.

Thanks,
[Your Name]
```

### Challenge 3: Technical Blocker (Harder Than Expected)

**Scenario:** Task you estimated at 3 hours is taking 8 hours. Problem is more complex than anticipated.

**Action:**
1. Assess why it's taking longer (your underestimate vs unforeseen complexity)
2. Determine impact (will you miss deadline?)
3. Decide on path forward
4. Communicate to client

**Decision Tree:**
- **If your underestimate:** Absorb the cost, don't charge client, learn for next time
- **If unforeseen complexity:** Legitimate reason to request timeline extension or change order
- **If both:** Split the difference (you eat some, negotiate some)

**Communication:**
```
Subject: Timeline Update - Technical Complexity Found

Hi [Client],

Quick heads up: I've hit a technical complexity I didn't anticipate
during the initial analysis. [Specific issue] is taking longer than
estimated because [reason].

Impact: Delivery will be 1 day later than originally scheduled
(now [new date] instead of [original date]).

The good news: This doesn't affect scope or quality. I'm making sure
the refactoring is done right rather than rushed.

I apologize for the delay and appreciate your understanding. I'll
have a status update by EOD tomorrow.

Thanks,
[Your Name]
```

### Challenge 4: Client Requests Addition (Scope Creep Attempt)

**Scenario:** Client says "While you're at it, can you also..." during execution.

**Action:**
1. Don't immediately say yes (even if it's "quick")
2. Reference SOW scope limits
3. Use Stage 8 change management process
4. Quote time and cost
5. Get written approval before proceeding

**Communication:**
```
Client: "Can you also add TypeScript types to these files?"

You: "I'd be happy to help with that! Adding TypeScript types is
outside our current refactoring scope (SOW specifies refactoring for
code quality, not type system conversion).

I can add TypeScript types as a change order:
- Time: ~4 hours
- Cost: $200
- Timeline impact: +1 day

Would you like me to send a formal change order for your approval?
Or we can schedule this as a separate engagement after this project."
```

**Key:** Frame it as helpful, not defensive. You're willing to do it, but it's additional work that requires a change order per your SOW.

---

## Service Quality Standards

### Quality = Meeting All Acceptance Criteria

**From SOW Section:**
- Every deliverable in SOW has acceptance criteria
- Your work must meet 100% of those criteria
- Client can reject delivery if criteria not met
- You don't get final payment until accepted

**Examples of Acceptance Criteria:**

**Code Refactoring:**
- All existing tests pass (100% green)
- Linting errors reduced by 80%+
- Cyclomatic complexity <10 per function
- Code follows best-practices-guide conventions
- Client approves via written sign-off

**Consulting Audit:**
- Report length meets package specification (20-30 pages for Standard)
- All 8 areas assessed (or 5 for Basic)
- Video walkthrough recorded (60 minutes for Standard)
- Deliverables provided in agreed format (PDF, Loom link)
- Client confirms receipt and completeness

**If you can't meet criteria:**
- Escalate immediately (don't surprise client at delivery)
- Explain why (legitimate blocker or your mistake)
- Propose solution (more time, adjusted criteria, partial delivery)
- Get written agreement on revised criteria

---

## Tools & Templates

### Time Tracking

**Tools:**
- Toggl (simple, accurate)
- Harvest (invoicing integration)
- Clockify (free alternative)
- Manual spreadsheet

**What to Track:**
- Task name
- Start time
- End time
- Notes (blockers, decisions)
- Billable vs non-billable (if hourly component)

**Why Track:**
- Improve future estimates
- Justify timeline extensions (data-backed)
- Calculate actual profit margin
- Identify time sinks (optimize process)

### Project Management

**For Solo Projects:**
- Linear (clean, fast)
- Notion (flexible, free)
- Spreadsheet (simple checklist)

**What to Track:**
- Tasks from SOW deliverables
- Status (Not Started, In Progress, Blocked, Complete)
- Due dates
- Client approvals received
- Blockers and resolutions

### Communication Tools

**Status Updates:**
- Email (formal, documented)
- Loom (video progress updates)
- Screenshots (visual progress)
- Fiverr messages (Fiverr projects)
- Slack (if client provides)

**File Sharing:**
- GitHub (code)
- Google Drive (documents)
- Dropbox (large files)
- Fiverr delivery (final delivery)

---

## Post-Execution Checklist

Before transitioning to Stage 9 (Delivery):

**Deliverables Complete:**
- [ ] All SOW deliverables finished
- [ ] Quality checklist 100% complete
- [ ] Acceptance criteria met
- [ ] Documentation finalized
- [ ] Code/files organized professionally

**Communication Complete:**
- [ ] Final status update sent
- [ ] Client pre-notified of delivery (24 hours)
- [ ] Video walkthrough recorded (if applicable)
- [ ] Handoff instructions prepared

**Admin Complete:**
- [ ] Time tracked and reconciled
- [ ] Expenses documented (if any)
- [ ] Lessons learned noted (for continuous improvement)
- [ ] Client testimonial request drafted (send after payment)

**Ready for Delivery:**
- [ ] All files packaged and ready to send
- [ ] Delivery method confirmed (email, Fiverr, GitHub, etc.)
- [ ] Payment reminder sent if not auto (milestone-based)
- [ ] Stage 9 process initiated

---

## Continuous Improvement

### After Each Project

**Retrospective Questions:**
1. Did I meet my time estimate? (If no, why not?)
2. Did client seem satisfied throughout? (Communication effective?)
3. Were there any scope creep attempts? (How did I handle?)
4. What took longer than expected? (Technical challenges?)
5. What went better than expected? (Positive surprises?)
6. Would I take this project again at this price? (Profitability?)

**Update Your Playbooks:**
- Add new common issues encountered
- Adjust time estimates based on actuals
- Improve communication templates
- Refine quality checklists
- Document new best practices

### Track Key Metrics

**Project Metrics:**
- Estimated hours vs actual hours (accuracy improving?)
- On-time delivery rate (target: >90%)
- First-time acceptance rate (target: >80%)
- Revision rounds per project (target: <2)
- Client satisfaction (NPS, reviews)

**Business Metrics:**
- Profit margin per project (revenue - hours × target rate)
- Repeat client rate (target: >30%)
- Upsell conversion rate (target: >20%)
- Referral rate (target: >10%)

---

## Related Stages

**Stage 6: Agreement & SOW** (Comes Before)
- Defines scope you're executing
- Establishes change order process
- Sets acceptance criteria

**Stage 8: Change Management** (Happens During)
- Handle scope change requests
- Process change orders
- Adjust timeline and payment

**Stage 9: Delivery & Acceptance** (Comes After)
- Formal delivery of completed work
- Client acceptance process
- Final payment collection

---

## Service-Specific Playbooks

**Navigate to service playbooks for detailed, day-by-day execution guides:**

1. `service-playbooks/code-refactoring-playbook.md` - Vibe Code Cleanup execution
2. `service-playbooks/llm-cost-optimization-playbook.md` - LLM cost audit execution
3. `service-playbooks/production-readiness-audit-playbook.md` - Production audit execution

**Communication templates:**
- `status-updates.md` - Weekly status email templates
- `risk-escalation.md` - How to communicate problems

---

## Key Principle

**Work execution is about consistent, high-quality delivery through clear communication and systematic process.**

Follow your playbook, communicate proactively, protect your scope, and deliver work that meets or exceeds documented acceptance criteria.

Your reputation is built on execution. Make every project a showcase of professionalism.
