# Stage 6: Statement of Work (SOW)

**Date:** Monday, February 14, 2025, 2:00 PM EST
**Signed:** Both parties signed electronically via DocuSign
**Duration:** 3 days (Feb 14-16, 2025)
**Template Used:** Simplified SOW for Fiverr engagement (not full development-sow-template)

**Note:** For Fiverr orders, a full 30-page SOW is overkill. This is a simplified 3-page version covering essentials.

---

## STATEMENT OF WORK
### Code Refactoring Services - TaskFlow Payment Processing

**SOW Reference:** SOW-2025-TaskFlow-001
**Effective Date:** February 14, 2025
**Proposal Reference:** Email dated Feb 14, 2025 12:15 PM EST

---

### PARTIES

**Developer:**
Matt Kerns
[Address redacted]
Email: matt@example.com

**Client:**
TaskFlow, Inc.
Attn: Sarah Chen, CTO
[Address redacted]
Email: sarah@taskflow.com

---

### 1. PROJECT OVERVIEW

**Service:** Code Refactoring - Vibe Code Cleanup (Standard Package)

**Scope:** Refactor 10 JavaScript files in TaskFlow's React/Node.js codebase using Clean Architecture principles and SOLID design patterns.

**Timeline:** 3 business days (February 14-16, 2025)

**Investment:** $345 USD (paid via Fiverr escrow)

---

### 2. SCOPE OF WORK

**Files to be Refactored (10 total):**

Payment Processing (8 files):
1. PaymentController.js
2. StripeService.js
3. SubscriptionManager.js
4. WebhookHandler.js
5. UserUpgrader.js
6. PricingCalculator.js
7. InvoiceGenerator.js
8. PaymentValidator.js

User Management (2 files):
9. UserService.js
10. TeamManager.js

**Total Lines of Code:** Approximately 2,500 LOC

**Refactoring Approach:**
- Apply Clean Architecture layered pattern
- Implement SOLID principles throughout
- Extract duplicate code (DRY principle)
- Fix identified bugs (webhook race condition, proration calculation, failed payment handling)
- Add proper error handling and validation

---

### 3. DELIVERABLES

**3.1 Technical Deliverables**
- Refactored source code (GitHub pull request)
- All existing tests passing
- New characterization tests added where coverage was missing

**3.2 Documentation**
- Before/after complexity metrics report (PDF)
- Architecture Decision Records (ADRs) - minimum 3 ADRs
- Developer onboarding guide (Markdown format)

**3.3 Knowledge Transfer**
- 15-minute video walkthrough (Loom recording)
- Code review session (async via GitHub PR comments)

---

### 4. TIMELINE

**Day 1 (Feb 14):** Analysis and planning
- Baseline complexity metrics
- Refactoring strategy document
- Characterization tests added
- Status update sent 6 PM EST

**Day 2 (Feb 15):** Core refactoring
- Refactor 7-8 files
- Continuous testing
- Status update sent EOD

**Day 3 (Feb 16):** Final files and documentation
- Refactor remaining 2-3 files
- Generate all documentation
- Submit pull request with all deliverables
- Final delivery via Fiverr

---

### 5. COMPENSATION

**Total Fee:** $345 USD

**Payment Method:** Fiverr escrow (already paid)

**Payment Release:** Upon Client approval of deliverables via Fiverr platform

---

### 6. CHANGE ORDER PROCESS

**Definition of Scope Change:**
Any work not explicitly listed in Section 2 (Scope of Work), including but not limited to:
- Additional files beyond the 10 listed
- New features (vs refactoring existing code)
- Additional revision rounds beyond 2 included revisions
- Extended timeline at Client request

**Change Order Procedure:**
1. Client submits written change request via email
2. Developer provides impact analysis within 24 hours:
   - Additional hours required
   - Cost ($35/hour for additional work)
   - Timeline impact
3. Developer creates formal change order
4. Client approves change order in writing
5. Work proceeds only after written approval

**Example Change Order:**
Adding AuthMiddleware.js (3rd user management file) = 4 hours × $35/hr = $140 + 0.5 day timeline extension

---

### 7. CLIENT RESPONSIBILITIES

Client shall provide:
- Read access to GitHub repository (already granted)
- Responses to clarifying questions within 24 business hours
- Approval/feedback on pull request within 48 hours of delivery
- Timely payment release on Fiverr upon satisfactory delivery

---

### 8. INTELLECTUAL PROPERTY

**Upon final payment**, all custom refactored code shall transfer to Client, including:
- Refactored source code
- Architecture Decision Records
- Developer onboarding guide

**Developer retains rights to:**
- Pre-existing methodologies and processes
- @matthewkerns/software-development-best-practices-guide (public repository)
- General refactoring techniques and patterns

**Open Source Software:** Project uses open source libraries (React, Node.js, etc.) subject to their respective licenses. Developer will not introduce copyleft licenses (GPL, AGPL) without Client approval.

---

### 9. CONFIDENTIALITY

Both parties agree to protect confidential information:

**Client Confidential Information:**
- TaskFlow source code and architecture
- Business logic and algorithms
- Customer data (if any accessed during refactoring)

**Confidentiality Period:** 2 years from project completion

**Exceptions:**
- Information already public or becomes public through no breach
- Information independently developed by receiving party
- Information required to be disclosed by law

**Developer agrees:** Not to share TaskFlow code publicly or use it in portfolio without written permission.

---

### 10. WARRANTIES AND DISCLAIMERS

**Developer warrants:**
- Services performed in professional, workmanlike manner
- Refactored code will not knowingly introduce new bugs
- Deliverables will substantially conform to proposal specifications

**Warranty Period:** 14 days from delivery (Feb 17 - March 3, 2025)

**Warranty Covers:**
- Bugs introduced by refactoring (not pre-existing bugs)
- Critical errors preventing code from running

**Warranty Does NOT Cover:**
- Pre-existing bugs in original code
- Issues from Client modifications to refactored code
- Problems from third-party services (Stripe API changes, etc.)

**Developer's Liability:** Limited to refund of fee paid ($345). Developer not liable for consequential damages, lost profits, or business interruption.

---

### 11. TERMINATION

Either party may terminate with written notice:

**Termination by Client:**
- Client pays for work completed on pro-rata basis
- Fiverr payment released for completed portion
- Developer delivers work-in-progress

**Termination by Developer:**
- If Client fails to provide required access or information for >7 days
- If Client breaches confidentiality
- Any unpaid amounts refunded via Fiverr

---

### 12. DISPUTE RESOLUTION

**Informal Resolution:** Parties agree to first attempt resolution via email/call.

**Fiverr Resolution Center:** If informal resolution fails, use Fiverr's Resolution Center.

**Governing Law:** State of [Your State]

**Mediation:** Before litigation, parties agree to attempt mediation.

---

### 13. GENERAL PROVISIONS

**Entire Agreement:** This SOW supersedes all prior communications and constitutes entire agreement.

**Amendments:** Must be in writing and signed by both parties.

**Independent Contractor:** Developer is independent contractor, not employee.

**Severability:** Invalid provisions severed; remaining provisions remain in force.

---

### 14. SIGNATURES

**CLIENT:**

Signature: _/s/ Sarah Chen________________

Printed Name: Sarah Chen

Title: CTO & Co-Founder

Date: February 14, 2025


**DEVELOPER:**

Signature: _/s/ Matt Kerns________________

Printed Name: Matt Kerns

Title: Full-Stack Developer

Date: February 14, 2025

---

**SOW Reference:** SOW-2025-TaskFlow-001
**Effective Date:** February 14, 2025
**Page Count:** 3 pages

**END OF STATEMENT OF WORK**

---

## Why This SOW Matters

### Protection for Developer

1. **Scope Clearly Defined:** 10 specific files listed (prevents "I thought you were doing all code")
2. **Change Order Process:** Formalized (prevents free scope creep)
3. **Liability Limited:** Capped at $345 (protects from excessive claims)
4. **IP Transfer on Payment:** Only after payment received (protects your work)
5. **Warranty Boundaries:** 14 days, covers only new bugs (realistic)

### Protection for Client

1. **Fixed Price:** $345, no hidden fees
2. **Clear Deliverables:** 5 specific items listed
3. **Timeline Commitment:** 3 days (Feb 14-16)
4. **Confidentiality:** Code won't be shared publicly
5. **Warranty:** 14-day bug fix period for issues you introduce

### Key Differences from Full Development SOW

**Full Development SOW (30 pages):**
- Phase 0: BRD creation
- Phased delivery (Phase 1, 2, 3)
- On-time delivery bonuses
- Buffer weeks
- Detailed payment schedule

**Simplified Fiverr SOW (3 pages):**
- Single phase (3 days)
- Fixed scope (10 files)
- Payment via Fiverr escrow (simpler)
- Streamlined legal terms

**When to use which:**
- Fiverr orders <$1,000: Simplified SOW
- Custom projects >$5,000: Full development SOW

---

## Sarah's Response After Signing (2:18 PM)

```
Subject: Re: SOW - Signed

Hi Matt,

Signed and returned! This looks great. I really appreciate the clarity on the change order process - knowing exactly what's in/out of scope gives me confidence.

One thing I noticed in Section 6: $35/hour for change orders. Is that the same rate if we wanted to do a Phase 2 later (like that AuthMiddleware.js file)?

Just curious for future planning.

Thanks!
Sarah
```

---

## Your Response (2:25 PM)

```
Subject: Re: SOW - Signed

Perfect, Sarah! SOW received and countersigned.

Good question on Phase 2 pricing. For the AuthMiddleware.js file (if we do it as a standalone project later), I'd quote it as a micro-project:

- 1 file, ~190 LOC
- Basic package pricing: $145
- 1-day turnaround
- Same deliverables (refactored code, mini metrics report, ADRs)

The $35/hour change order rate is specifically for mid-project additions (like if we discover a critical bug file we missed during our initial analysis).

For planned future work, package pricing is more cost-effective for you. Basic package = $145 for up to 3 files, which is better than $35/hr × 4 hours = $140 for just 1 file (and you get the full documentation suite).

Make sense?

Matt

P.S. - Starting work now. Status update coming tonight!
```

---

## SOW Success Indicators

**Signed:** Within 2 hours of sending ✅
**Objections:** None ✅
**Client Questions:** Clarifying (future pricing), not objecting ✅
**Relationship:** Strengthened (clarity builds trust) ✅

---

## Next Stage

SOW signed, work begins.

**Next Step:** Stage 7 - Work Execution (`07-execution.md`)

Day 1 analysis starts immediately (2:30 PM, Feb 14).
