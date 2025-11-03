# Change Order Template

**Ready-to-use formal change request document**

---

## Purpose

This template creates a legally-binding modification to the original Statement of Work (SOW). It documents scope changes, additional costs, and timeline impacts before work begins.

**When to Use:** Any time a client requests work outside the original SOW scope.

**Key Principle:** No work begins until client signs this change order.

---

## Template: Standard Change Order

```
================================================================================
                              CHANGE ORDER #[X]
================================================================================

Project Name:      [Project Name]
Client Name:       [Client Legal Name]
Developer Name:    [Your Legal Name]
Original SOW Date: [Date]
Change Order Date: [Today's Date]

================================================================================
ORIGINAL SCOPE (Reference)
================================================================================

From Statement of Work dated [Date]:

Package Tier: [Basic/Standard/Premium]

Original Deliverables:
[Copy relevant deliverables from SOW, e.g.:]
- Up to 10 files or 2,000 lines of code refactored
- Clean Architecture patterns implementation
- SOLID + DRY principles
- Before/after metrics report
- Architecture decision records (ADRs)
- Developer onboarding guide

Original Timeline: [X] days (Delivery by [Date])
Original Cost: $[Amount]

================================================================================
REQUESTED CHANGE
================================================================================

Client has requested the following additions/modifications to the original scope:

[Describe the change in client's words, then in technical terms]

Example:
"Client requests refactoring of 3 additional API client files (AuthClient.ts,
UserClient.ts, PaymentClient.ts) to match the Clean Architecture patterns
applied to the original 10 files. These files were not included in the
original scope."

Specific additions:
- [List specific new deliverables]
- [Be explicit about what's being added]
- [Quantify where possible: "3 files", "2 pages", "1 integration"]

================================================================================
IMPACT ANALYSIS
================================================================================

DEVELOPMENT HOURS
Original estimated hours: [X] hours
Additional hours required: [Y] hours
New total estimated hours: [X+Y] hours

Breakdown of additional hours:
- [Task 1]: [Hours] hours
- [Task 2]: [Hours] hours
- [Task 3]: [Hours] hours
- Subtotal: [Y] hours

COST IMPACT
Hourly rate (per SOW): $[Rate]/hour
Additional cost: [Y] hours × $[Rate]/hour = $[Total]

New project total:
- Original cost: $[Original]
- Change order cost: $[Addition]
- New total cost: $[Sum]

TIMELINE IMPACT
Original delivery date: [Date]
Additional time required: [X] days
New delivery date: [New Date]

Reason for timeline extension:
[Explain why additional days are needed - developer bandwidth, complexity, etc.]

DEPENDENCIES AFFECTED
[List any other deliverables or milestones affected by this change]

Example:
- Final delivery pushed from Nov 15 to Nov 20 (+5 days)
- Knowledge transfer session rescheduled to Nov 22
- No impact to other milestones

RISKS/CONSIDERATIONS
[Any risks client should be aware of]

Example:
- Refactoring additional files may reveal deeper architectural issues
- Integration testing time may increase slightly
- Client review period remains 2 business days

================================================================================
PAYMENT TERMS
================================================================================

Payment for this change order:
Amount: $[Total]
Due: [Before work begins / Upon approval / With next milestone / Upon completion]

Accepted payment methods:
- [Credit card via Fiverr]
- [PayPal]
- [Bank transfer]
- [Other]

Invoice will be sent separately upon change order approval.

================================================================================
ACCEPTANCE CRITERIA
================================================================================

Additional deliverables will meet the same quality standards as original scope:

[List specific acceptance criteria for new deliverables]

Example:
- 3 API client files refactored following Clean Architecture patterns
- SOLID principles applied consistently
- Inline documentation explaining architectural decisions
- Updated metrics report including new files
- Code review and revision round included

================================================================================
CLIENT APPROVAL
================================================================================

By signing below, Client approves this change order and agrees to:
1. Additional cost of $[Amount]
2. Revised delivery date of [New Date]
3. Payment terms as specified above
4. All terms from original SOW remain in effect except as modified herein

Client agrees to pay change order cost before work begins on additional scope.

Client Signature: _________________________________

Client Name (Print): _________________________________

Date: _________________________________


Developer Signature: _________________________________

Developer Name (Print): _________________________________

Date: _________________________________

================================================================================
NOTES
================================================================================

[Any additional notes, context, or references]

This Change Order supersedes conflicting terms in the original SOW only where
specifically modified herein. All other SOW terms remain in full effect.

This Change Order becomes effective upon signature by both parties.

================================================================================
```

---

## Example: Vibe Code Cleanup - 3 Additional Files

```
================================================================================
                              CHANGE ORDER #1
================================================================================

Project Name:      Vibe Code Cleanup - Legacy API Refactoring
Client Name:       Acme Software Inc.
Developer Name:    Matthew Kerns
Original SOW Date: November 1, 2025
Change Order Date: November 8, 2025

================================================================================
ORIGINAL SCOPE (Reference)
================================================================================

From Statement of Work dated November 1, 2025:

Package Tier: Standard ($345)

Original Deliverables:
- Up to 10 files or 2,000 lines of code refactored
- Clean Architecture patterns implementation
- SOLID + DRY principles
- Comprehensive inline documentation
- Before/after metrics report
- Architecture decision records (ADRs)
- Developer onboarding guide
- 2 revision rounds

Original Timeline: 3 days (Delivery by November 12, 2025)
Original Cost: $345

================================================================================
REQUESTED CHANGE
================================================================================

Client has requested the following additions to the original scope:

"Can you also refactor our 3 API client files to match the Clean Architecture
patterns you're applying to the other files? They're currently inconsistent
with the rest of the codebase and it would be great to have them match."

Specific additions:
- Refactor AuthenticationClient.ts (~350 LOC)
- Refactor UserManagementClient.ts (~280 LOC)
- Refactor PaymentProcessingClient.ts (~420 LOC)
- Total: 3 files, ~1,050 additional lines of code
- Apply same Clean Architecture patterns as original 10 files
- Include these files in metrics report and ADRs

================================================================================
IMPACT ANALYSIS
================================================================================

DEVELOPMENT HOURS
Original estimated hours: 12 hours
Additional hours required: 4.5 hours
New total estimated hours: 16.5 hours

Breakdown of additional hours:
- Analysis & planning (3 files): 0.5 hours
- Refactoring AuthenticationClient.ts: 1.5 hours
- Refactoring UserManagementClient.ts: 1.0 hours
- Refactoring PaymentProcessingClient.ts: 1.5 hours
- Subtotal: 4.5 hours

COST IMPACT
Hourly rate (per SOW): $35/hour
Additional cost: 4.5 hours × $35/hour = $157.50

New project total:
- Original cost: $345.00
- Change order cost: $157.50
- New total cost: $502.50

TIMELINE IMPACT
Original delivery date: November 12, 2025
Additional time required: 1 day
New delivery date: November 13, 2025

Reason for timeline extension:
Additional 4.5 hours of development work requires one extra day to maintain
quality standards. Keeps project on track without requiring weekend work.

DEPENDENCIES AFFECTED
- Final delivery pushed from Nov 12 to Nov 13 (+1 day)
- Client review period starts Nov 13 instead of Nov 12
- Knowledge transfer call rescheduled from Nov 14 to Nov 15
- No impact to revision rounds (still 2 included)

RISKS/CONSIDERATIONS
- API client refactoring may reveal integration issues with authentication flow
- Testing time may increase slightly (additional 30 min already included in estimate)
- Client review period remains 2 business days per original SOW

================================================================================
PAYMENT TERMS
================================================================================

Payment for this change order:
Amount: $157.50
Due: Before work begins on additional 3 files (within 24 hours of approval)

Accepted payment methods:
- Credit card via Fiverr (preferred)
- PayPal (matthewkerns@example.com)

Invoice #CO-001 will be sent separately upon approval.

================================================================================
ACCEPTANCE CRITERIA
================================================================================

Additional deliverables will meet the same quality standards as original scope:

- 3 API client files refactored following Clean Architecture patterns
- SOLID principles applied (Single Responsibility, Open/Closed, etc.)
- DRY principles applied (no code duplication)
- Comprehensive inline documentation explaining architectural decisions
- Files integrated into before/after metrics report
- ADRs updated to include API client refactoring decisions
- Developer onboarding guide updated with API client patterns
- 2 revision rounds apply to entire project (including new files)

================================================================================
CLIENT APPROVAL
================================================================================

By signing below, Client approves this change order and agrees to:
1. Additional cost of $157.50
2. Revised delivery date of November 13, 2025
3. Payment due within 24 hours of approval
4. All terms from original SOW remain in effect except as modified herein

Client agrees to pay change order cost before work begins on additional scope.

Client Signature: _________________________________

Client Name (Print): _________________________________

Date: _________________________________


Developer Signature: _________________________________

Developer Name (Print): Matthew Kerns

Date: _________________________________

================================================================================
NOTES
================================================================================

This change represents a 33% increase in refactoring scope (10 files → 13 files)
and 52% increase in lines of code (2,000 LOC → 3,050 LOC). Pricing reflects
the hourly rate established in original SOW ($35/hour).

Client specifically requested these files after seeing initial refactoring
approach on Day 2 of project. Adding now prevents need for separate engagement.

This Change Order supersedes conflicting terms in the original SOW only where
specifically modified herein. All other SOW terms remain in full effect.

This Change Order becomes effective upon signature by both parties.

================================================================================
```

---

## Customization Guide

### Required Customizations

**Every change order must update:**
1. **Header section** - Project name, client, dates, change order number
2. **Original scope** - Copy from actual SOW
3. **Requested change** - Describe client's specific request
4. **Impact analysis** - Calculate hours, cost, timeline for THIS change
5. **Acceptance criteria** - Define success for new deliverables
6. **Signature date** - Leave blank for client to fill

### Change Order Numbering

**Sequential numbering per project:**
- First change: Change Order #1
- Second change: Change Order #2
- And so on...

**Format:** `CO-[ProjectID]-[Number]`
- Example: CO-VIBE-001, CO-VIBE-002

### When to Create New vs Amend

**New Change Order (preferred):**
- Each client request gets its own change order
- Keeps impact analysis clear
- Easy to track costs per change
- Recommended approach

**Amended Change Order (rare):**
- Only if client requests modification BEFORE approving original change order
- Mark as "Change Order #1 - Amended"
- Show what changed from original

---

## Delivery Methods

### Email (Preferred)

**Subject:** Change Order #[X] - [Project Name] - Approval Required

**Attach:** PDF of change order document

**Body:** See `communication-templates.md` - Template 2

### Project Management Tool

- Upload to shared project folder
- Request formal approval/signature
- Track status (Pending → Approved → In Progress → Complete)

### Fiverr Platform

- Send via Fiverr messaging
- Request written approval: "Please reply 'I approve Change Order #1' to proceed"
- Attach PDF for client records
- Create custom offer for additional cost

---

## Approval Tracking

### Required Client Actions

**Valid approval methods:**
1. **Signed PDF** - Client downloads, signs, returns
2. **Electronic signature** - DocuSign, HelloSign, etc.
3. **Written confirmation** - Email stating "I approve Change Order #[X]"
4. **Platform approval** - Fiverr custom offer accepted

**Invalid approval (do NOT accept):**
- Verbal approval on call (must be in writing)
- "Okay" in chat without specifics
- Implied approval ("let's do it")

### Record Keeping

**Save these documents:**
- Original change order PDF sent to client
- Signed change order PDF from client
- Email thread with approval
- Invoice for change order cost
- Delivery confirmation

**Storage location:** `project-files/[client]/change-orders/`

---

## Common Variations

### Variation 1: Hourly Rate Change Order

**Use when:** SOW includes hourly rate, change order is time-based

**Format:**
```
Additional hours required: [X] hours
Hourly rate (per SOW): $[Rate]/hour
Total cost: [X] × $[Rate] = $[Total]
```

### Variation 2: Fixed-Price Change Order

**Use when:** Change is well-defined, can be quoted as fixed price

**Format:**
```
Fixed price for additional scope: $[Amount]
This includes all necessary work to complete [deliverable]
No additional charges regardless of time required
```

### Variation 3: Per-Item Change Order

**Use when:** Scope change is countable items (files, pages, integrations)

**Format:**
```
Additional items: [X] files
Rate per file: $35/file
Total cost: [X] × $35 = $[Total]
```

### Variation 4: Scope Reduction Change Order

**Use when:** Client wants to REMOVE scope and reduce cost

**Format:**
```
SCOPE REDUCTION
Items removed from original scope: [List items]
Cost reduction: -$[Amount]
New total cost: $[Original] - $[Reduction] = $[New Total]
```

---

## Best Practices

### Do's

- **Number change orders sequentially** per project
- **Include detailed breakdown** of hours and costs
- **Reference original SOW explicitly** for comparison
- **Get signature before starting** additional work
- **Keep language professional** and blame-free
- **Provide clear acceptance criteria** for new deliverables
- **Calculate timeline impact** realistically

### Don'ts

- **Don't use vague language** ("approximately", "around", "maybe")
- **Don't skip the approval step** ("I'll send it later")
- **Don't blame client** for scope change (professional tone)
- **Don't underestimate** to make change seem smaller
- **Don't forget timeline impact** (cost isn't the only factor)
- **Don't create change order after work done** (defeats the purpose)

---

## FAQ

### How quickly should I respond with a change order?

**Within 24 business hours of client request.** Faster is better. Shows professionalism and keeps project momentum.

### What if client refuses to sign?

**Then scope doesn't change.** Politely explain that you'll complete the original scope as agreed, and the additional request can be a separate project or Phase 2. See `communication-templates.md` - Template 4.

### Can I bundle multiple changes into one change order?

**Not recommended.** Each change should have its own change order for clarity. Exception: Client requests multiple related changes at the same time (within same email).

### What if I underestimated the hours in the change order?

**Your responsibility.** Complete the change order as quoted. Use this as learning for future estimates. Do NOT go back to client asking for more money.

### Should I charge my full hourly rate or discount?

**Charge full rate from SOW.** Discounting sets bad precedent. See `pricing-changes.md` for when discounting makes sense (rare).

---

## Next Steps

1. **Save this template** in your project files
2. **Customize header** with your business name/logo
3. **Practice filling out** with example scenario
4. **Review with lawyer** if handling enterprise contracts
5. **Use consistently** for every scope change request

---

**Remember:** This document protects both you and your client. It's not adversarial—it's professional project management.
