# Contract Clauses Library

**Copy-Paste Ready Legal Language for SOWs**

This library provides pre-written legal clauses for common situations. Choose the variation that matches your project type, risk level, and business model.

---

## Table of Contents

1. [Intellectual Property Ownership](#1-intellectual-property-ownership)
2. [Payment Terms](#2-payment-terms)
3. [Termination Clauses](#3-termination-clauses)
4. [Liability Limitations](#4-liability-limitations)
5. [Warranty Provisions](#5-warranty-provisions)
6. [Dispute Resolution](#6-dispute-resolution)
7. [Confidentiality](#7-confidentiality)
8. [Change Order Process](#8-change-order-process)

---

## 1. Intellectual Property Ownership

### Option A: Full Transfer Upon Final Payment (Standard for Development)

**When to use:** Custom development where client pays for exclusive ownership

```
Upon receipt of final payment, all intellectual property rights in custom-developed
deliverables shall transfer to Client, including but not limited to:
- Source code written specifically for this project
- Database schemas and migrations
- Custom design assets
- Project-specific documentation

Developer retains all rights to:
- Pre-existing code libraries, frameworks, and components
- Reusable utilities and helper functions
- General methodologies and processes
- Knowledge and experience gained

Client receives a non-exclusive, perpetual, worldwide license to use pre-existing
components as integrated into deliverables for Client's internal business purposes.

If final payment is not received within 30 days of invoice date, ownership does NOT
transfer and Client must immediately cease use of all deliverables.
```

---

### Option B: Shared Ownership with License Back

**When to use:** When you want to reuse project components in other work

```
Upon final payment, Client receives:
1. Exclusive ownership of custom business logic, branding, and content
2. Non-exclusive ownership of technical implementation (code)
3. Exclusive right to use deliverables for Client's business

Developer retains:
1. Right to reuse technical components in other projects (excluding Client's
   proprietary business logic and branding)
2. Right to create derivative works for other clients
3. Right to display non-confidential portions in portfolio with Client permission

Neither party may sublicense deliverables to third parties without mutual written consent.
```

---

### Option C: License-Only (Developer Retains Ownership)

**When to use:** SaaS, productized services, or when building on your proprietary platform

```
Developer retains all intellectual property rights to deliverables. Client receives
a non-exclusive, perpetual (or term-limited), non-transferable license to use
deliverables for Client's internal business purposes only.

License Restrictions:
- Client may not modify, reverse engineer, or create derivative works
- Client may not sublicense, resell, or redistribute deliverables
- Client may not remove copyright or proprietary notices
- License terminates if Client breaches payment or usage terms

Upon termination of license, Client must:
- Cease all use of deliverables
- Delete all copies within 30 days
- Provide written certification of deletion
```

---

### Option D: Consulting/Advisory (Client Owns, No Code Transfer)

**When to use:** Consulting engagements where you deliver recommendations, not code

```
All deliverables created under this agreement, including reports, recommendations,
analyses, and presentations, become the exclusive property of Client upon final payment.

Client may use, modify, and distribute deliverables for Client's internal and external
business purposes without restriction.

Consultant retains rights to:
- General methodologies, frameworks, and processes
- Reuse of concepts and approaches with other clients (without Client's confidential data)
- Knowledge and experience gained during engagement

Consultant may reference engagement in portfolio or marketing materials with Client's
prior written consent, which may include anonymization requirements.
```

---

## 2. Payment Terms

### Option A: Milestone-Based (Recommended for Development)

**When to use:** Projects with clear phases and deliverables

```
Total project cost: $[AMOUNT]

Payment Schedule:
1. [%]% ($[AMOUNT]) upon SOW signature - Non-refundable deposit
2. [%]% ($[AMOUNT]) upon [milestone 1 completion]
3. [%]% ($[AMOUNT]) upon [milestone 2 completion]
4. [%]% ($[AMOUNT]) upon [milestone 3 completion]
5. [%]% ($[AMOUNT]) upon final delivery and acceptance

Payment Terms:
- Due within 7 calendar days of invoice date
- Bank transfer (ACH), credit card (Stripe, +3% fee), or PayPal (+3.5% fee)
- Currency: United States Dollars (USD)
- Late payments: 1.5% interest per month (18% APR)
- Work paused if payment >14 days overdue until account current
- Developer may terminate for non-payment >30 days overdue

Client responsible for all collection costs including attorney fees if payment dispute
requires legal action.
```

---

### Option B: Monthly Retainer (Ongoing Services)

**When to use:** Retainer agreements with recurring monthly fees

```
Monthly retainer: $[AMOUNT] for [X] hours per month
Effective rate: $[AMOUNT/X] per hour ([$]% discount vs. standard $[Y]/hour)

Billing:
- Invoiced on 1st of each month for upcoming month
- Payment due within 7 days
- Auto-payment via credit card recommended

Overage hours:
- Hours beyond monthly allocation billed at $[RATE]/hour
- Invoiced with next month's retainer
- No rollover for overage hours

Late payment:
- 1.5% monthly interest (18% APR)
- Services suspended if >14 days overdue
- Agreement may be terminated if >30 days overdue

Prepayment discounts available:
- Quarterly: [X]% discount
- Annual: [Y]% discount
```

---

### Option C: Upfront with Completion Bonus

**When to use:** Build trust while protecting cashflow; incentivizes on-time delivery

```
Total project cost: $[BASE AMOUNT] + $[BONUS] on-time delivery bonus

Payment Structure:
1. [%]% ($[AMOUNT]) upon SOW signature - Non-refundable
2. [%]% ($[AMOUNT]) upon [mid-point milestone]
3. [%]% ($[AMOUNT]) upon completion

On-Time Delivery Bonus:
If all deliverables completed by [DATE] without using buffer period:
- Developer receives $[BONUS] performance bonus
- Total project cost: $[BASE + BONUS]

If buffer period required or deadline missed:
- No bonus paid
- Total project cost remains $[BASE AMOUNT]

This structure aligns incentives for efficient, quality delivery.

Standard late payment terms apply (1.5% monthly interest, work stoppage >14 days).
```

---

### Option D: 50/50 Split (Simple)

**When to use:** Small projects, established client relationships, low risk

```
Total project cost: $[AMOUNT]

Payment Terms:
- 50% ($[AMOUNT]) upon SOW signature - Non-refundable deposit
- 50% ($[AMOUNT]) upon delivery of all deliverables

Due within 7 days of invoice. Late payments: 1.5% monthly interest.
Work paused if payment >14 days overdue.

Accepted methods: Bank transfer (preferred), credit card (+3% fee), PayPal (+3.5% fee).
```

---

## 3. Termination Clauses

### Option A: Termination for Convenience (14-Day Notice)

**When to use:** Standard for most contracts; allows exit with notice

```
Either party may terminate this SOW for any reason with 14 calendar days written notice.

Upon termination by Client:
- Client pays for all work completed through termination date on pro-rata basis
- Initial deposit is non-refundable (work completed in planning phase)
- Any milestone payments already made are non-refundable (work completed)
- Developer delivers all work-in-progress in current state
- IP ownership transfers only for fully paid work

Upon termination by Developer:
- Developer delivers all completed work
- Any advance payments for uncompleted work refunded on pro-rata basis
- IP ownership transfers for paid work

Example: If Client terminates after Phase 1 (50% paid, 50% work complete):
- No refund due (payment matches work)
- Client receives Phase 1 deliverables
- No obligation to complete Phase 2
```

---

### Option B: Termination for Cause Only

**When to use:** When you want commitment; typical for large projects or retainers

```
This SOW may only be terminated for material breach by the non-breaching party.

Material Breach includes:
- By Client: Non-payment >30 days, failure to provide required access/info causing
  >2 week delay, confidentiality breach
- By Developer: Abandonment (no communication >10 days), gross negligence,
  confidentiality breach

Process:
1. Non-breaching party provides written notice specifying breach
2. Breaching party has 10 calendar days to cure
3. If not cured, non-breaching party may terminate immediately

Upon termination for cause:
- Non-breaching party may pursue remedies and damages
- Developer entitled to payment for work completed prior to breach (if Client breach)
- Client may withhold payment pending cure (if Developer breach)
- Breaching party liable for damages caused

If Client wishes to terminate without cause during initial term:
- Early termination fee: [50]% of remaining contract value
- Ensures Developer is compensated for reserved capacity
```

---

### Option C: Immediate Termination (High-Risk Projects)

**When to use:** When you need flexibility; when trust is low

```
Either party may terminate this SOW immediately upon written notice.

Upon immediate termination:
- Client pays for all hours worked through termination date at hourly rate per SOW
- Minimum charge: Initial deposit (non-refundable)
- Developer delivers work-in-progress in current state
- No penalty or early termination fees
- IP ownership transfers only for paid work

Hourly rate for pro-rated payment calculation:
- [Your rate specified in SOW]
- Applied to actual hours logged (time tracking records provided)

This provision allows either party to exit quickly if relationship isn't working.
```

---

### Option D: Project Abandonment Clause

**When to use:** Protect against clients who ghost mid-project

```
If Client fails to respond to Developer communications for 30 consecutive days and
does not provide requested information, access, or approvals, Developer may declare
project abandoned.

Upon abandonment declaration:
- Developer sends written notice of intent to close project
- Client has 10 days to respond and resume engagement
- If no response, project automatically terminates
- All payments made are non-refundable (work completed)
- Developer has no further obligations
- IP ownership for completed paid work transfers to Client

Developer may charge storage fee of $[AMOUNT]/month for project files retained beyond
abandonment if Client later requests delivery.
```

---

## 4. Liability Limitations

### Option A: Cap at Contract Value (Standard)

**When to use:** Standard for most projects

```
Developer's total liability under this agreement, whether in contract, tort,
negligence, strict liability, or otherwise, shall not exceed the total fees paid
by Client under this SOW.

Developer is NOT liable for:
- Consequential, indirect, incidental, special, exemplary, or punitive damages
- Lost profits, revenue, savings, or business opportunities
- Business interruption or loss of business goodwill
- Cost of substitute services or technology
- Loss of data or corruption of data (Client responsible for backups)
- Third-party claims arising from Client's use of deliverables
- Damages arising more than [30] days after cause of action

These limitations apply even if:
- Developer advised of possibility of damages
- Limited remedy fails of its essential purpose
- Damages were foreseeable

The parties agree this allocation of risk is reflected in the pricing. Developer
could not provide services at this price without these limitations.
```

---

### Option B: Higher Cap for High-Value Projects

**When to use:** Large projects (>$50k) where client wants more protection

```
Developer's total liability under this agreement shall not exceed the LESSER of:
1. Three times (3X) the total fees paid by Client, OR
2. $[HARD CAP AMOUNT - e.g., $500,000]

Developer is NOT liable for consequential, indirect, incidental, special, or punitive
damages, including but not limited to lost profits, business interruption, or loss
of data.

Exception: No limitation applies to:
- Developer's gross negligence or willful misconduct
- Developer's breach of confidentiality obligations
- Developer's infringement of third-party intellectual property

This increased cap reflects the scope and value of this engagement.
```

---

### Option C: No Consequential Damages (Essential)

**When to use:** Always include this language to exclude biggest risk

```
IN NO EVENT SHALL DEVELOPER BE LIABLE FOR CONSEQUENTIAL, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR PUNITIVE DAMAGES, HOWEVER CAUSED AND UNDER ANY THEORY OF
LIABILITY, INCLUDING BUT NOT LIMITED TO:

- Lost profits or revenue
- Loss of business opportunities or competitive advantage
- Business interruption or downtime
- Loss or corruption of data
- Cost of substitute services, goods, or technology
- Loss of business goodwill or reputation
- Failure to realize expected savings
- Third-party claims against Client

This exclusion applies even if Developer has been advised of the possibility of
such damages and even if limited remedies fail of their essential purpose.

Developer's sole liability and Client's exclusive remedy for any claim is limited to:
- Correction of deficient deliverables, OR
- Refund of fees paid for deficient deliverables (at Developer's option)
```

---

### Option D: Professional Services Liability (Consulting)

**When to use:** Consulting/advisory where you're not building code

```
Consultant's total liability shall not exceed fees paid for the specific engagement
giving rise to the claim (not total fees under SOW if multiple engagements).

CONSULTANT IS NOT LIABLE FOR:
- Client's implementation decisions based on Consultant's recommendations
- Results or outcomes from following Consultant's advice
- Third-party actions or failures
- Client's failure to follow recommendations
- Changes in market conditions or technology after recommendations provided

Consultant's role is advisory only. All business decisions, implementation choices,
and execution are Client's responsibility and risk.

Client acknowledges that:
- Recommendations are based on information available at time of engagement
- Future results cannot be guaranteed
- Implementation success depends on factors outside Consultant's control
- Client has independent judgment and is not relying solely on Consultant's advice
```

---

## 5. Warranty Provisions

### Option A: Limited Warranty (Standard)

**When to use:** Standard for development projects

```
Developer warrants that:

1. Professional Standards: Services will be performed in professional, workmanlike
   manner consistent with industry standards

2. Original Work: Custom code will be Developer's original work (except pre-existing
   components and open source software)

3. Functionality: Deliverables will substantially conform to specifications in
   Business Requirements Document (BRD)

4. No Infringement: Custom work will not knowingly infringe third-party intellectual
   property rights

Warranty Period: 30 days from final delivery

Warranty Coverage:
- Defects: Bugs preventing features from working as specified in BRD
- Critical errors: System crashes, data loss, security vulnerabilities
- Non-conformance to BRD specifications

Warranty Remedy:
- Developer will correct covered defects at no charge within reasonable time
- If defect cannot be corrected after reasonable attempts, Client may request
  partial refund (pro-rated for defective feature)

Warranty Does NOT Cover:
- Issues caused by Client modifications to code
- Problems from third-party services, APIs, or platforms
- Issues from Client's hosting environment or infrastructure
- Feature requests or enhancements not in original scope
- Performance issues from higher-than-specified load
- Defects reported after 30-day warranty period

TO MAKE WARRANTY CLAIM:
Client must report defect in writing within warranty period with:
- Detailed description of issue
- Steps to reproduce
- Expected vs. actual behavior
- Evidence (screenshots, logs, error messages)
```

---

### Option B: Extended Warranty with Maintenance Option

**When to use:** When offering optional paid support; larger projects

```
Standard Warranty: 30 days from delivery (no charge, covers defects per Section 5A above)

Extended Warranty Options:

Option 1: 90-Day Warranty
- Cost: $[AMOUNT] (purchased at project completion)
- Extends coverage to 90 days
- Same defect coverage as standard warranty
- Email support included

Option 2: 6-Month Support & Maintenance
- Cost: $[AMOUNT]/month
- Defect fixes (no limit)
- Minor enhancements (up to [X] hours/month)
- Priority support (4-hour response)
- Security updates
- Dependency updates (libraries, frameworks)

Option 3: Annual Support & Maintenance
- Cost: $[AMOUNT]/year (save [%]% vs. monthly)
- All Option 2 benefits for 12 months
- Quarterly health checks
- Annual technology review

Extended warranties must be purchased within 30 days of final delivery.
```

---

### Option C: No Warranty (Consulting/Advisory)

**When to use:** Consulting where you deliver advice, not implementation

```
Consultant provides recommendations and advice based on information available and
Consultant's professional judgment at time of engagement.

NO WARRANTIES PROVIDED:
Consultant makes no warranties, express or implied, including but not limited to:
- Fitness for a particular purpose
- Merchantability
- Accuracy or completeness of recommendations
- Results from implementing recommendations

Consultant does not guarantee or warrant:
- Specific business outcomes, results, or ROI
- That recommendations will achieve desired goals
- That Client will successfully implement recommendations
- That market conditions or assumptions won't change

Client acknowledges:
- Recommendations are opinions, not guarantees
- Implementation and results are Client's responsibility
- External factors affect outcomes beyond Consultant's control
- Client has independent judgment and expertise

Consultant's sole obligation is to provide recommendations in professional manner
based on engagement scope. All implementation risk and business outcomes are
Client's responsibility.
```

---

### Option D: Narrow Functional Warranty

**When to use:** When you want minimum warranty exposure; risky projects

```
Developer's sole warranty: Custom code will execute without fatal errors in the
specified production environment at time of delivery.

"Fatal error" means:
- Application crashes completely
- Data corruption or loss
- Critical security vulnerability (OWASP Top 10 critical)

Warranty does NOT cover:
- Non-critical bugs or errors
- Performance, speed, or scalability
- User experience or design preferences
- Compatibility with unspecified environments
- Integration with services not tested
- Changes in third-party APIs or platforms

Warranty Period: 14 days from delivery

Remedy: Developer will fix fatal errors or refund payment for non-functional component.

EXCEPT FOR THE ABOVE, ALL DELIVERABLES PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND.
```

---

## 6. Dispute Resolution

### Option A: Mediation Then Litigation (Recommended)

**When to use:** Standard for most contracts; cost-effective dispute resolution

```
STEP 1: GOOD FAITH NEGOTIATION
If dispute arises, parties shall first attempt to resolve through good faith
negotiation between authorized decision-makers within 14 days.

STEP 2: MEDIATION (REQUIRED)
If negotiation fails, parties agree to mediation before litigation:
- Either party may demand mediation by written notice
- Mediator selected by mutual agreement within 10 days
- If no agreement on mediator, appointed by [local mediation service - JAMS, AAA]
- Mediation conducted within 30 days of demand
- Location: [Your city, state]
- Each party pays own costs; mediator fees split equally
- Parties attend in good faith with decision-makers present

STEP 3: LITIGATION (IF MEDIATION FAILS)
If mediation does not resolve dispute within 45 days:

Exclusive Venue: State or federal courts located in [Your County, Your State]

Governing Law: Laws of State of [Your State], without regard to conflict of laws

Attorney's Fees: Prevailing party entitled to recover reasonable attorney's fees,
costs, and expenses

Each party responsible for own discovery costs (depositions, experts, documents)

CONTINUED PERFORMANCE:
Unless SOW terminated, parties shall continue performing obligations during dispute,
except Developer may suspend work if payment dispute and payment overdue.

INJUNCTIVE RELIEF:
Either party may seek injunctive relief for breach of confidentiality or
unauthorized use of IP without first going through mediation if immediate
harm threatened.
```

---

### Option B: Binding Arbitration (Faster, More Expensive)

**When to use:** When you want binding decision faster than litigation

```
Any dispute, claim, or controversy arising from this agreement shall be resolved by
binding arbitration, not litigation.

Arbitration Rules: American Arbitration Association (AAA) Commercial Arbitration Rules

Process:
- Either party may demand arbitration by written notice
- One arbitrator selected by mutual agreement within 15 days
- If no agreement, arbitrator appointed by AAA
- Arbitration conducted within 60 days of demand
- Location: [Your city, state]
- Each party may conduct reasonable discovery (documents, depositions)

Arbitrator's Authority:
- May award any remedy available in court (damages, injunctions, specific performance)
- May award attorney's fees to prevailing party
- Decision is final and binding (very limited appeal rights)

Arbitration Costs:
- Arbitrator fees and AAA administrative fees split equally
- Each party pays own attorney fees (unless arbitrator awards to prevailing party)

Confidentiality: Arbitration proceedings and decision are confidential

Exception: Either party may seek injunctive relief in court for:
- Breach of confidentiality
- Unauthorized use of intellectual property
- Other situations requiring immediate equitable relief

Arbitration decision may be entered as judgment in any court with jurisdiction.
```

---

### Option C: Informal Dispute Resolution (For Small Projects)

**When to use:** Small projects (<$10k) where legal costs would be disproportionate

```
For disputes under $[SMALL AMOUNT - e.g., $5,000]:

STEP 1: EMAIL ESCALATION
Party claiming dispute sends detailed written explanation to other party's designated
representative. Recipient has 5 business days to respond with proposed resolution.

STEP 2: PHONE CONFERENCE
If not resolved via email, parties schedule 30-minute phone call within 10 days
to discuss resolution in good faith.

STEP 3: SMALL CLAIMS COURT
If not resolved within 30 days total, either party may file in small claims court
in [Your County, State]. Small claims court provides faster, less expensive resolution
for disputes under jurisdictional limit.

NO ATTORNEY'S FEES: Each party pays own costs regardless of outcome (encourages
reasonable settlements).

For disputes exceeding $[SMALL AMOUNT], follow standard mediation/litigation process
per main SOW.

OPTIONAL BINDING BASEBALL ARBITRATION (Fast & Fair):
As alternative to litigation, parties may agree to "baseball arbitration":
- Each party submits final settlement offer to neutral third party
- Third party selects one offer (all or nothing, no middle ground)
- Selected offer is binding on both parties
- Encourages reasonable offers
- Cost: Third party fee (typically $500-1,000) split equally
```

---

## 7. Confidentiality

### Option A: Standard Mutual Confidentiality

**When to use:** Most contracts where both parties share sensitive information

```
MUTUAL CONFIDENTIALITY OBLIGATIONS

Definition: "Confidential Information" means any information disclosed by one party
("Disclosing Party") to the other ("Receiving Party") that:
- Is marked "Confidential" or with similar designation
- Is reasonably understood to be confidential given its nature or circumstances
- Includes but is not limited to: trade secrets, business plans, technical data,
  customer lists, code, financial information, strategies

Obligations: Receiving Party shall:
- Keep Confidential Information confidential using at least the same care as for
  its own confidential information (but no less than reasonable care)
- Not disclose to third parties without Disclosing Party's written consent
- Use Confidential Information only for purposes of this agreement
- Limit access to employees, contractors, and advisors with need-to-know and
  confidentiality obligations

Duration: Obligations survive for 2 years after:
- Agreement termination, OR
- Disclosure of specific information (whichever is longer)

EXCEPTIONS - Not Confidential If:
1. Public: Information is or becomes publicly available through no breach
2. Prior Knowledge: Receiving Party already knew information before disclosure
3. Independent Development: Receiving Party independently developed without using
   Confidential Information
4. Rightful Receipt: Received from third party without confidentiality obligation
5. Legal Requirement: Must be disclosed by law or court order (with prompt notice
   to Disclosing Party if legally permitted)

Return/Destruction: Upon termination or request, Receiving Party shall:
- Return or destroy all Confidential Information
- Provide written certification of destruction if requested
- May retain one copy in secure archives for legal compliance only

Remedies: Breach may cause irreparable harm. Disclosing Party entitled to seek
injunctive relief without proving damages, in addition to other remedies.
```

---

### Option B: One-Way Confidentiality (You Receive, Don't Disclose)

**When to use:** When you'll see client's confidential info but won't share yours

```
Developer agrees to keep confidential all Client information including but not limited to:
- Source code, systems, architecture, and technical infrastructure
- Business strategies, plans, roadmaps, and financial information
- Customer data, user information, and analytics
- Trade secrets, proprietary processes, and methodologies
- Any information marked "Confidential" or reasonably understood to be confidential

Developer shall:
- Not disclose Client confidential information to any third party without prior
  written consent
- Not use confidential information except as necessary to perform services under SOW
- Limit access to Developer's employees and subcontractors with need-to-know and
  confidentiality obligations
- Protect confidential information with at least same care as Developer's own
  confidential information (minimum: reasonable care)

Duration: 2 years after agreement termination

Exceptions: Standard exceptions apply (public, prior knowledge, independent
development, legal requirement)

Developer may disclose aggregate, anonymized data or general insights gained (without
Client's specific data or identifiers) in marketing materials, case studies, or
with other clients.

Remedies: Developer acknowledges breach may cause irreparable harm for which damages
are inadequate remedy. Client entitled to seek injunctive relief.
```

---

## 8. Change Order Process

### Option A: Hourly Rate with Processing Fee (Recommended)

**When to use:** Standard for most development and consulting projects

```
DEFINITION OF SCOPE CHANGE
Any work not explicitly defined in approved Business Requirements Document (BRD) or
SOW Scope section, including:
- Additional features or functionality
- Modifications beyond specifications
- Additional integrations, platforms, or environments
- Architecture changes
- Extended timeline at Client request
- Additional revisions beyond those included

CHANGE REQUEST PROCEDURE

1. Request: Client submits written change request describing:
   - What is requested
   - Why it's needed
   - Priority/urgency
   - Preferred timeline

2. Impact Analysis: Developer provides within 2 business days:
   - Confirmation whether change is in-scope or out-of-scope
   - If out-of-scope: Hours required, cost, timeline impact

3. Change Order: Developer creates formal change order documenting:
   - Original scope reference (BRD section)
   - Detailed description of change
   - Pricing: Hours × hourly rate + processing fee
   - Timeline adjustment
   - Updated total contract value

4. Approval: Client approves in writing (email or signature)

5. Execution: Work proceeds only after written approval

PRICING FOR CHANGES
- Hourly rate: $[RATE]/hour (Lead Dev), $[RATE]/hour (Junior), $[RATE]/hour (QA)
- Processing fee: $[FEE] per change request (covers analysis and documentation)
- Minimum billable increment: 1 hour per role

NO SURPRISES
Work performed without approved change order is:
- At Developer's discretion (not Client-requested)
- Not billable to Client
- Does not extend timeline or modify scope
```

---

### Option B: Fixed Processing Fee Per Change (Simpler)

**When to use:** When changes likely to be small; want to discourage frequent changes

```
CHANGE ORDER FEES

Any requested work outside approved scope requires change order:

Flat fee per change request: $[AMOUNT - e.g., $500]

Fee covers:
- Impact analysis and estimation
- Documentation and change order creation
- Project plan updates
- Up to [X] hours of implementation (e.g., 2 hours)

Changes requiring >[X] hours billed additionally at $[RATE]/hour

Why flat fee:
- Discourages "scope creep by a thousand small requests"
- Covers administrative overhead of processing changes
- Provides budget predictability for small changes

Process:
1. Client requests change in writing
2. Developer analyzes and confirms fee
3. Client approves (pre-payment required)
4. Developer implements change
5. If exceeds included hours, additional invoice sent

Accumulated impact: Multiple changes may compound timeline delays.
```

---

### Option C: Included Modification Budget (Client-Friendly)

**When to use:** Build client goodwill; high-trust relationships

```
INCLUDED MODIFICATIONS

Client may request modifications to deliverables within original scope up to:
- [X]% of total contract value (e.g., 5%), OR
- [Y] hours of revision work (e.g., 10 hours), OR
- [Z] rounds of revisions (e.g., 3 rounds)

[Choose one metric above that fits project type]

Included modifications cover:
- Minor adjustments to features as specified
- Refinements based on testing feedback
- Clarifications of ambiguous requirements
- Small changes not altering core functionality

NOT included (require change order):
- New features not in original scope
- Major architectural changes
- Additional integrations or platforms
- Expanded functionality beyond specifications

After included budget exhausted:
- Additional changes require change order
- Priced at $[RATE]/hour
- Processing fee: $[FEE] per change order
- Timeline impact assessed and documented

This provision provides flexibility for minor refinements while protecting against
scope creep for major changes.
```

---

### Option D: No Changes Allowed (Fixed Scope Only)

**When to use:** When BRD is comprehensive; you want absolute scope protection

```
FIXED SCOPE - NO CHANGES

This agreement is based on fixed scope defined in Business Requirements Document (BRD)
approved by Client in Phase 0.

NO CHANGES PERMITTED:
Client may not request any changes, additions, or modifications to approved scope
during project execution.

Rationale:
- Pricing and timeline are based on fixed scope
- Changes disrupt project flow and team allocation
- Fixed scope ensures on-time, on-budget delivery
- Client had opportunity to refine scope during Phase 0

If Client requests change:
- Developer will note request for future phase/project
- Current project continues per approved BRD only
- Client may engage Developer for additional work after current project completes

Exception - Bug Fixes:
If Developer's implementation does not meet BRD specifications due to Developer error,
Developer will correct at no charge (not considered a "change").

Exception - Technical Necessity:
If technical constraint discovered requiring change to deliver functionality as
specified, Developer will propose solution. If solution acceptable to both parties,
change implemented at no additional cost (since original spec is being met, just
differently).

This strict policy ensures project completes on time and on budget as agreed.
```

---

## Usage Guidelines

**How to Use This Library:**

1. **Read entire clause** to understand implications
2. **Match to your situation** using "When to use" guidance
3. **Customize placeholders** [in brackets] with your specifics
4. **Ensure consistency** with other SOW sections
5. **Combine carefully** - some clauses interact (e.g., IP + Payment + Termination)

**When to Consult Lawyer:**

- Projects >$15,000
- International clients (different jurisdiction)
- High-risk industries (healthcare, finance, government)
- Client wants you to sign their contract (always have lawyer review)
- Significant IP transfer or licensing
- Unusual terms or requirements

**Disclaimer:**
These clauses are provided as general guidance, not legal advice. Consult a qualified
attorney in your jurisdiction for review of your specific contracts. Laws vary by state
and circumstances.

---

**Last Updated:** [Date]
**Version:** 1.0
