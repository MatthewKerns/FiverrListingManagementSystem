# Pricing Changes Guide

**How to price change orders fairly and profitably**

---

## Purpose

This guide helps you calculate accurate, fair pricing for out-of-scope work requests while maintaining profitability and client relationships.

**Key Principle:** Charge fairly for additional work. Don't undervalue your time.

---

## Pricing Approaches Overview

### Three Main Approaches

**1. Hourly Rate (Most Common)**
- Use rate established in SOW
- Estimate hours required
- Multiply: Hours × Rate = Cost
- **Best for:** Well-defined additions

**2. Per-Item Pricing**
- Set rate per countable unit
- Count units requested
- Multiply: Units × Per-Unit Rate = Cost
- **Best for:** Repeatable work (files, pages, integrations)

**3. Fixed-Price Quote**
- Quote total price for entire change
- Absorb risk of underestimation
- **Best for:** Complex changes, package deals

---

## Approach 1: Hourly Rate Pricing

### When to Use

**Ideal for:**
- SOW already includes hourly rate
- Scope change is time-based
- Effort is estimable but variable
- Ongoing work or retainer additions

### How to Calculate

**Step 1: Determine your hourly rate**

**Option A: Use SOW rate (if stated)**
- SOW says: "Additional work billed at $35/hour"
- Use that rate consistently

**Option B: Calculate from package pricing**
```
Package price: $345
Estimated hours: 12 hours
Effective rate: $345 ÷ 12 = $28.75/hour

But charge HIGHER for change orders (premium for scope changes):
Change order rate: $35/hour (20-25% higher than effective rate)
```

**Why charge higher?** Change orders interrupt workflow, require re-planning, and carry risk.

**Step 2: Estimate hours required**

**Break down the work:**
```
Task 1: Analysis and planning → 0.5 hours
Task 2: Implementation → 2.0 hours
Task 3: Testing and QA → 0.5 hours
Task 4: Documentation → 0.5 hours
─────────────────────────────────────
Total: 3.5 hours
```

**Add buffer (10-20%):**
```
Base estimate: 3.5 hours
Buffer (20%): 0.7 hours
Final estimate: 4.2 hours → Round to 4.5 hours
```

**Step 3: Calculate cost**
```
Hours: 4.5 hours
Rate: $35/hour
─────────────────
Cost: $157.50
```

### Example: Code Refactoring - 3 Additional Files

**Client request:** "Can you refactor 3 more API client files?"

**Calculation:**
```
AuthClient.ts:     1.5 hours
UserClient.ts:     1.0 hours
PaymentClient.ts:  1.5 hours
Analysis & docs:   0.5 hours
──────────────────────────
Subtotal:          4.5 hours

Rate (from SOW):   $35/hour
──────────────────────────
Total:             $157.50
```

**Presentation to client:**
```
"Those 3 API client files would add approximately 4.5 hours to the project.
At our agreed rate of $35/hour, that's $157.50 for the change order.
Delivery would extend by 1 day (Nov 13 instead of Nov 12)."
```

---

## Approach 2: Per-Item Pricing

### When to Use

**Ideal for:**
- Repeatable, consistent work
- Countable units (files, pages, endpoints, integrations)
- Client wants predictable pricing
- You've done this work many times (confident estimates)

### How to Calculate Per-Item Rate

**Step 1: Estimate hours per item**
```
Average time to refactor 1 file: 1.2 hours
```

**Step 2: Set per-item price**
```
Hours per file: 1.2 hours
Hourly rate: $35/hour
──────────────────────────────
Base price: 1.2 × $35 = $42/file

Rounded for simplicity: $45/file
```

**Why round up?** Simplicity + buffer for variation

### Common Per-Item Rates

**Code Refactoring:**
- Per file (simple): $35-45
- Per file (complex): $60-75
- Per 100 LOC: $15-25

**Consulting:**
- Per system analysis: $400-600
- Per stakeholder interview (60 min): $150-200
- Per follow-up call (30 min): $75-100

**Development:**
- Per API endpoint: $200-350
- Per page/component: $150-300
- Per integration: $300-500
- Per OAuth provider: $150-250

**Documentation:**
- Per page (comprehensive): $50-75
- Per API doc: $100-150
- Per user guide: $200-400

### Example: Per-File Pricing

**Client request:** "Can you refactor 5 more files?"

**Calculation:**
```
Per file rate: $40/file
Number of files: 5
─────────────────────────
Total: $200
```

**Presentation to client:**
```
"I charge $40 per file for refactoring work beyond the original scope.
For 5 additional files, that would be $200 total. This would add 2 days
to the delivery timeline."
```

---

## Approach 3: Fixed-Price Quote

### When to Use

**Ideal for:**
- Large scope additions
- Client wants certainty
- Bundling multiple changes
- Complex work difficult to estimate hourly

### How to Calculate

**Step 1: Estimate total hours**
```
Feature A: 3 hours
Feature B: 2 hours
Feature C: 4 hours
Integration & testing: 2 hours
Documentation: 1 hour
──────────────────────────────
Subtotal: 12 hours
```

**Step 2: Add substantial buffer**
```
Base estimate: 12 hours
Buffer (30%): 3.6 hours
──────────────────────────────
Total estimate: 15.6 hours
```

**Why larger buffer?** You absorb overrun risk.

**Step 3: Calculate and round**
```
Hours: 15.6 hours
Rate: $35/hour
──────────────────────────────
Subtotal: $546

Round to: $550 or $595 (odd number psychology)
```

### Example: Feature Bundle

**Client request:** "Can you add password reset, email verification, and 2FA?"

**Calculation:**
```
Password reset flow: 3 hours
Email verification: 2 hours
2FA (SMS): 4 hours
Testing all features: 2 hours
Documentation: 1 hour
──────────────────────────────
Subtotal: 12 hours
Buffer (30%): 3.6 hours
──────────────────────────────
Total: 15.6 hours × $35/hour = $546

Fixed price quote: $595
```

**Presentation to client:**
```
"Adding password reset, email verification, and 2FA as a bundle would be
$595 fixed price. This includes all implementation, testing, and documentation.
Delivery would extend by 5 days."
```

---

## When to Discount (Rarely)

### Valid Discount Scenarios

**Scenario 1: Bundle Discount**
- Client requests multiple changes at once
- Discount 10-15% for bundling
- Example: 3 separate changes = $450 → Bundle price = $395

**Scenario 2: Relationship Investment**
- Long-term client with repeat business
- Strategic relationship worth building
- Discount 10-20% on first change order
- Example: "Since this is our third project together, I can do $140 instead of $157.50"

**Scenario 3: Your Error/Underestimation**
- You underestimated original scope
- Item should have been in original SOW
- Discount or absorb cost entirely
- Example: "Actually, this should have been included. No additional charge."

**Scenario 4: Flexible Timeline**
- Client lets you do work when you have availability
- Fill your schedule gaps
- Discount 10-15% for timeline flexibility
- Example: "If you're flexible on timing, I can do this for $135 instead of $157.50"

### Invalid Discount Scenarios (Don't Do This)

**❌ Client asks for discount without reason**
- "Can you give me a better price?"
- **Response:** "Pricing reflects the time and expertise required"

**❌ Fear of losing client**
- Worried client will say no
- **Response:** If they value your work, they'll pay fair price

**❌ Feeling guilty for charging**
- Imposter syndrome
- **Response:** You're a professional, charge accordingly

**❌ "This should be quick" assumption**
- Client says it's easy
- **Response:** Charge for your expertise, not just time

---

## Presenting Pricing to Clients

### The Psychology of Pricing Presentation

**Principle 1: Justify the Cost**

❌ **Poor presentation:**
```
"That will be $157.50 more."
```

✅ **Good presentation:**
```
"To add those 3 files with the same quality standards (Clean Architecture,
SOLID principles, documentation, and metrics), it would be approximately
4.5 additional hours. At our agreed rate of $35/hour, that's $157.50.
This ensures the new files match the quality of the original 10."
```

**Principle 2: Provide Context**

❌ **Poor presentation:**
```
"It's out of scope. $200."
```

✅ **Good presentation:**
```
"Looking at our SOW, the Standard package includes up to 10 files. These
5 additional files would bring the total to 15 files—a 50% increase in
scope. To maintain the same quality and timeline, this would be $200
additional (5 files × $40/file). Would you like me to send a formal
change order?"
```

**Principle 3: Offer Options**

❌ **Poor presentation:**
```
"That's $400. Take it or leave it."
```

✅ **Good presentation:**
```
"I can handle this three ways:

Option 1: Add it to current project via change order ($400, +2 days)
Option 2: Defer to Phase 2 after current delivery (same price, later timeline)
Option 3: Reduce current scope to fit budget (remove 2 features from original)

Which approach works best for you?"
```

### Email Template for Pricing Presentation

```
Subject: Change Request - [Feature/Work Description] - Pricing

Hi [Client Name],

Thanks for the request to [describe what they asked for]. I've analyzed
what this would involve and put together pricing for you.

SCOPE ADDITION
[Describe what they're asking for in clear terms]

EFFORT REQUIRED
[Break down the work into understandable chunks]
- [Task 1]: [Hours/Effort]
- [Task 2]: [Hours/Effort]
- [Task 3]: [Hours/Effort]
Total: [Hours] hours

COST
At our agreed rate of $[Rate]/hour: $[Total Cost]

TIMELINE IMPACT
This would extend delivery by [X] days (new delivery date: [Date])

NEXT STEPS
If you'd like to proceed, I'll send a formal change order for your approval.
Once approved, I'll integrate this into the current project timeline.

Alternatively, we could defer this to a Phase 2 after completing the current
deliverables.

Which approach would you prefer?

Best,
[Your Name]
```

---

## Pricing Edge Cases

### Edge Case 1: Scope Reduction

**Client wants to REMOVE items from scope**

**Pricing approach:**
```
Original cost: $345 (10 files)
Remove 3 files: -$120 (3 × $40/file)
───────────────────────────────────
New cost: $225
```

**Important:** Only reduce price if work hasn't been done yet.

### Edge Case 2: Technology Change Mid-Project

**Client wants to switch technologies**

**Pricing approach:**
- Evaluate if current work can be salvaged
- If not, consider this a new project (not change order)
- Negotiate: Complete current scope, then new proposal for new tech

**Example:**
```
"Switching from React to Vue at this point would essentially be starting over.
I recommend we complete the current React implementation as agreed, then I can
provide a separate proposal for a Vue version if needed."
```

### Edge Case 3: Unlimited Revisions Request

**Client wants unlimited revisions**

**Pricing approach:**
- Calculate cost of additional revision rounds
- Or offer fixed price for unlimited revisions with time cap

**Example:**
```
Standard package includes 2 revision rounds.

Option 1: Purchase additional revisions at $75/round
Option 2: Upgrade to Premium package (3 revisions included)
Option 3: Unlimited revisions for +$200 (capped at 5 rounds max)
```

### Edge Case 4: Rush/Expedited Work

**Client wants faster delivery**

**Pricing approach:**
- 50-100% rush fee for significant timeline compression
- Must not impact quality

**Example:**
```
Standard timeline: 3 days (delivery Nov 13)
Rush timeline: 1 day (delivery Nov 10)

Rush fee: 75% of base price
Base: $345
Rush fee: $258.75
───────────────────────────────
Total: $603.75
```

---

## Pricing Checklist

**Before quoting any change order, verify:**

- [ ] Checked SOW for hourly rate or used calculated rate
- [ ] Estimated hours with realistic buffer (10-30%)
- [ ] Calculated total cost accurately
- [ ] Determined timeline impact
- [ ] Considered whether discount is warranted (usually no)
- [ ] Prepared justification for pricing
- [ ] Ready to present options to client
- [ ] Documented calculation for your records

---

## Common Pricing Mistakes

### Mistake 1: Underpricing to Win Approval

❌ **Wrong thinking:** "I'll charge $100 instead of $150 so they say yes"

✅ **Correct thinking:** "Fair price is $150. If they decline, it wasn't profitable work anyway."

**Impact:** Sets bad precedent, reduces profitability, devalues your work.

### Mistake 2: Forgetting to Include All Tasks

❌ **Wrong calculation:**
```
3 files × 1.5 hours = 4.5 hours
Cost: 4.5 × $35 = $157.50
```

✅ **Correct calculation:**
```
3 files × 1.5 hours = 4.5 hours
Documentation: 0.5 hours
Testing: 0.5 hours
──────────────────────────────
Total: 5.5 hours
Cost: 5.5 × $35 = $192.50
```

**Impact:** You absorb the forgotten costs, reducing profit.

### Mistake 3: Not Adding Buffer

❌ **Wrong estimate:** Use exact estimate (3.5 hours)

✅ **Correct estimate:** Add 20% buffer (3.5 → 4.2 → round to 4.5 hours)

**Impact:** Overruns eat into profit, timeline slips.

### Mistake 4: Charging Less Than SOW Rate

❌ **Wrong thinking:** "Change orders should be cheaper than main project"

✅ **Correct thinking:** "Change orders should be same rate or higher (interruption premium)"

**Impact:** Incentivizes scope creep (cheaper to add later than buy higher tier upfront).

### Mistake 5: Vague Pricing

❌ **Poor communication:** "It'll be a few hundred dollars"

✅ **Clear communication:** "It will be $275 (7.5 hours × $35/hour) plus 1 day delivery extension"

**Impact:** Client surprises, disputes, damaged relationship.

---

## Rate Calculation Reference

### How to Set Your Hourly Rate

**Method 1: Target Annual Income**
```
Desired annual income: $100,000
Billable hours per year: 1,200 (50% of work time)
────────────────────────────────────────────────
Hourly rate: $100,000 ÷ 1,200 = $83.33/hour

Round to: $85/hour or $100/hour
```

**Method 2: Market Research**
- Research competitor rates for similar services
- Position yourself: Budget (20% below market), Market (at market), Premium (20-50% above)

**Method 3: Package Reverse-Engineering**
```
Standard package price: $345
Estimated hours: 12 hours
Effective rate: $28.75/hour

But this includes overhead. For change orders:
Change order rate: $35-40/hour (25-40% higher)
```

### Rate Tiers by Service Type

**Code Refactoring / Development:**
- Junior/Budget: $25-35/hour
- Mid-level: $35-60/hour
- Senior/Expert: $60-100/hour
- Enterprise/Specialized: $100-150/hour

**Consulting / Advisory:**
- Junior: $50-75/hour
- Mid-level: $75-125/hour
- Senior: $125-200/hour
- Executive/Strategic: $200-400/hour

**Fiverr Average (for reference):**
- Most successful sellers: $30-75/hour effective rate
- Top 1% sellers: $75-150/hour effective rate

---

## Real-World Examples

### Example 1: Small Addition (Hourly Rate)

**Client:** "Can you add a loading spinner to the auth forms?"

**Calculation:**
```
Implementation: 0.5 hours
Testing: 0.25 hours
─────────────────────────
Total: 0.75 hours → Round to 1 hour

Cost: 1 hour × $35/hour = $35
```

**Decision:** Strategic yes (builds goodwill, <1 hour)

**Response:** "Happy to add that as a courtesy since we're already in those files!"

### Example 2: Medium Addition (Per-Item)

**Client:** "Can you refactor 3 more files?"

**Calculation:**
```
Per file rate: $40
Files: 3
─────────────────────────
Cost: 3 × $40 = $120
```

**Response:** "Those 3 files would be $120 additional (our standard $40/file rate). I can have them done by Nov 13. Want me to send the change order?"

### Example 3: Large Addition (Fixed Price)

**Client:** "Can you add user roles, permissions, and an admin dashboard?"

**Calculation:**
```
User roles system: 4 hours
Permissions logic: 3 hours
Admin dashboard: 6 hours
Testing & QA: 2 hours
Documentation: 1 hour
─────────────────────────
Subtotal: 16 hours
Buffer (30%): 4.8 hours
─────────────────────────
Total: 20.8 hours × $35/hour = $728

Fixed price: $750
```

**Response:** "That's a significant feature set! I can add user roles, permissions, and admin dashboard for $750 fixed price. This would extend delivery by 7 days. Alternatively, we could make this a Phase 2 project. Which works better for your timeline?"

---

## Next Steps

1. **Calculate your hourly rate** using methods above
2. **Include hourly rate in all SOWs** to simplify change orders
3. **Create per-item pricing sheet** for your common services
4. **Practice presenting pricing** professionally and confidently
5. **Track change orders** to improve future estimates

---

**Remember:** Fair pricing protects your business and enables you to deliver quality work. Don't apologize for charging what you're worth.
