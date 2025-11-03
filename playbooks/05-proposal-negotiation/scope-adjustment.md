# Scope Adjustment Framework

**How to Reduce Scope to Meet Budget While Maintaining Quality and Profitability**

---

## Overview

Scope adjustment is the professional way to meet client budget constraints without devaluing your work. Instead of discounting, you proportionally reduce deliverables to match the available budget.

**Core Principle:**
```
Price ↓ 30% = Scope ↓ 30%
```

Maintain your hourly rate. Adjust what you deliver, not what you charge per hour.

**When to Use Scope Adjustment:**
- Client has legitimate budget constraints
- Original scope included nice-to-haves
- Phased delivery is possible
- Core functionality can standalone
- Client is good-fit otherwise

**When NOT to Use:**
- Scope already minimal (nothing to cut)
- Client wants full scope at reduced price
- Every feature is critical
- Budget reduction is >50%

---

## The Scope Adjustment Process

### Step 1: Identify Core vs. Nice-to-Have Features

**Core Features (Must-Have):**
- Essential to solve primary problem
- Without these, solution doesn't work
- Client explicitly stated as critical
- Baseline functionality

**Nice-to-Have Features:**
- Enhancements to core solution
- Convenience improvements
- Future-state features
- Polish and optimization

**Example: Vibe Code Cleanup**

**Original Scope (Standard Package - $345):**
- Refactor 10 files or 2,000 LOC
- Apply SOLID principles
- Clean Architecture patterns
- Comprehensive documentation
- Before/after metrics report
- Architecture Decision Records (ADRs)
- Developer onboarding guide
- 2 revision rounds

**Budget: $200 (58% of original)**

**Core vs. Nice-to-Have:**

CORE (Must-Have):
- Refactor code (reduced to 5 files)
- Apply SOLID principles
- Basic documentation
- Before/after metrics
- 1 revision round

NICE-TO-HAVE (Defer):
- Clean Architecture patterns (if time allows)
- Comprehensive ADRs
- Developer onboarding guide
- Second revision round
- Additional 5 files

**Adjusted Proposal at $200:**
```
INCLUDED:
- Up to 5 files or 1,000 LOC refactored
- SOLID principles implementation
- Inline code documentation
- Before/after complexity metrics
- 1 round of revisions

DEFERRED (Available as Phase 2 for $150):
- Remaining 5 files
- Architecture Decision Records
- Developer onboarding guide
- Additional revision round
```

### Step 2: Create Scope Reduction Matrix

**Impact vs. Effort Analysis**

For each feature, assess:
- **Impact:** How much value does this provide? (High/Medium/Low)
- **Effort:** How much work does this require? (High/Medium/Low)

**Priority Framework:**

```
┌─────────────────────────────────────────┐
│  HIGH IMPACT / LOW EFFORT               │
│  → KEEP (quick wins)                    │
├─────────────────────────────────────────┤
│  HIGH IMPACT / HIGH EFFORT              │
│  → KEEP (core value)                    │
├─────────────────────────────────────────┤
│  LOW IMPACT / LOW EFFORT                │
│  → CUT FIRST (easy savings)             │
├─────────────────────────────────────────┤
│  LOW IMPACT / HIGH EFFORT               │
│  → CUT SECOND (poor ROI)                │
└─────────────────────────────────────────┘
```

**Example Matrix: Web App Development Project**

| Feature | Impact | Effort | Priority | Keep/Cut |
|---------|--------|--------|----------|----------|
| User authentication | High | Medium | 1 | KEEP |
| Dashboard (basic) | High | Low | 1 | KEEP |
| Dashboard (advanced charts) | Medium | High | 4 | CUT |
| Email notifications | Medium | Low | 2 | KEEP |
| SMS notifications | Low | Medium | 5 | CUT |
| User profile management | High | Medium | 1 | KEEP |
| Admin panel | Medium | High | 4 | CUT |
| API integration (critical) | High | High | 1 | KEEP |
| API integration (nice-to-have) | Low | Medium | 5 | CUT |
| Responsive mobile design | High | Medium | 1 | KEEP |
| Dark mode | Low | Medium | 5 | CUT |

**Budget Reduction: 40% → Cut lowest priority 40% of effort**

### Step 3: Re-Pricing Methodology

**Calculate New Price:**

1. **Estimate Hours Saved**
   - Original estimate: [X] hours
   - Features cut save: [Y] hours
   - New estimate: [X - Y] hours

2. **Apply Hourly Rate**
   - Hourly rate: $[rate]
   - New hours × rate = New price

3. **Validate Proportionality**
   - Original: $5,000 for 50 hours = $100/hour
   - Reduced: $3,000 for 30 hours = $100/hour
   - Rate maintained ✓

**Example Calculation:**

**Original Proposal:**
- Scope: Features A, B, C, D, E
- Estimate: 50 hours
- Price: $5,000
- Rate: $100/hour

**Client Budget:** $3,000

**Scope Adjustment:**
- Remove Features D and E
- Savings: 20 hours
- New estimate: 30 hours
- New price: 30 hours × $100/hour = $3,000

**Proportionality Check:**
- Budget reduction: 40% ($5,000 → $3,000)
- Scope reduction: 40% (50 hours → 30 hours)
- Rate maintained: $100/hour
- ✓ Fair adjustment

### Step 4: Present Adjusted Proposal

**Key Elements:**

1. **Side-by-Side Comparison**
   - Original scope and price
   - Adjusted scope and price
   - Clear visual comparison

2. **Explain Trade-offs**
   - What they're gaining (fits budget)
   - What they're losing (deferred features)
   - Impact on outcomes

3. **Deferred Features Path**
   - How to add back later
   - Estimated cost for Phase 2
   - Timeline implications

4. **Maintain Enthusiasm**
   - Focus on what's included
   - Emphasize core value delivery
   - Show willingness to work with them

**Presentation Template:**

```
SCOPE ADJUSTMENT: MEETING YOUR $[X] BUDGET

ORIGINAL PROPOSAL: $[ORIGINAL]
✓ [Feature 1]
✓ [Feature 2]
✓ [Feature 3]
✓ [Feature 4]
✓ [Feature 5]

ADJUSTED PROPOSAL: $[ADJUSTED]
✓ [Feature 1] (core)
✓ [Feature 2] (core)
✓ [Feature 3] (core)
✗ [Feature 4] (deferred to Phase 2)
✗ [Feature 5] (deferred to Phase 2)

WHAT YOU'LL BE ABLE TO DO:
[Outcome 1]
[Outcome 2]
[Outcome 3]

WHAT'S DEFERRED:
[Outcome 4] - can be added later
[Outcome 5] - can be added later

PHASE 2 (OPTIONAL):
Add deferred features for approximately $[AMOUNT]
Timeline: [X] weeks after Phase 1

This approach delivers core value within your budget while preserving
the option to expand later.
```

---

## Scope Reduction Strategies

### Strategy 1: Feature Reduction

**Remove entire features to reduce scope.**

**Best For:**
- Modular projects
- Clear feature boundaries
- Independent components

**Example:**
```
Original: Authentication + Dashboard + Reports + Admin Panel
Budget Reduction: 30%
Adjusted: Authentication + Dashboard + Reports
Defer: Admin Panel (add later for $X)
```

### Strategy 2: Depth Reduction

**Keep all features, but reduce depth/complexity.**

**Best For:**
- Tightly coupled systems
- MVP approach
- Proof-of-concept projects

**Example:**
```
Original: Advanced analytics with 15 metrics, custom visualizations
Budget Reduction: 40%
Adjusted: Basic analytics with 5 key metrics, standard charts
Defer: Custom visualizations, additional metrics
```

### Strategy 3: Quality Reduction (Careful!)

**Reduce polish, not functionality.**

**Best For:**
- Time-to-market critical
- Internal tools (not customer-facing)
- Prototypes

**What Can Be Reduced:**
- Documentation detail
- UI polish
- Edge case handling
- Performance optimization

**What CANNOT Be Reduced:**
- Core functionality
- Security
- Data integrity
- Critical user flows

**Example:**
```
Original: Comprehensive documentation, polished UI, optimized performance
Budget Reduction: 25%
Adjusted: Basic documentation, functional UI, acceptable performance
Note: Can enhance in Phase 2
```

### Strategy 4: Phased Delivery

**Split project into sequential phases.**

**Best For:**
- Large projects
- Budget available over time
- Learning/iteration needed

**Example:**
```
ORIGINAL: $10,000 (all features, 8 weeks)

PHASED APPROACH:
Phase 1 (Now): $4,000
- [Core Feature A]
- [Core Feature B]
- [Core Feature C]
- Timeline: 3 weeks

Phase 2 (Later): $3,500
- [Enhancement D]
- [Enhancement E]
- Timeline: 2 weeks

Phase 3 (Future): $2,500
- [Enhancement F]
- [Enhancement G]
- Timeline: 2 weeks

Total: Same $10,000, spread over time
```

### Strategy 5: Timeline Extension

**Reduce monthly cost by extending timeline.**

**Best For:**
- Budget available but spread thin
- No urgent deadline
- Part-time availability acceptable

**Example:**
```
Original: $5,000, 4 weeks (full-time engagement)
Budget Issue: Cash flow constraint

Adjusted: $5,000, 8 weeks (part-time engagement)
Effective cost: $625/week instead of $1,250/week

Same scope, extended timeline = easier monthly budget hit
```

---

## Example: Vibe Code Cleanup Scope Adjustment

**Original Proposal: Standard Package - $345**

**Scope:**
- Refactor up to 10 files or 2,000 LOC
- Apply SOLID principles and Clean Architecture
- Comprehensive inline documentation
- Before/after complexity metrics report
- Architecture Decision Records (ADRs)
- Developer onboarding guide
- 2 rounds of revisions
- 3-day turnaround

**Client Budget: $200**

**Budget Analysis:**
- Reduction: $145 (42% decrease)
- Must reduce scope by ~40-45%
- Maintain hourly rate (~$100-115/hour)

### Step 1: Core vs. Nice-to-Have

**MUST-HAVE (Core Problem):**
- Refactor most critical code files
- Apply SOLID principles
- Basic documentation explaining changes
- Metrics showing improvement
- 1 revision round

**NICE-TO-HAVE (Enhancements):**
- Clean Architecture transformation (more extensive)
- Comprehensive ADRs for every decision
- Full onboarding guide
- Second revision round
- Additional files beyond critical ones

### Step 2: Impact/Effort Matrix

| Deliverable | Impact | Effort | Priority | Decision |
|-------------|--------|--------|----------|----------|
| Refactor critical 5 files | High | High | 1 | KEEP |
| SOLID principles | High | Medium | 1 | KEEP |
| Basic inline docs | High | Low | 1 | KEEP |
| Metrics report | High | Low | 1 | KEEP |
| 1 revision round | Medium | Low | 2 | KEEP |
| Refactor additional 5 files | Medium | High | 3 | CUT |
| Comprehensive ADRs | Low | Medium | 4 | CUT |
| Onboarding guide | Low | Medium | 5 | CUT |
| 2nd revision round | Low | Low | 5 | CUT |

### Step 3: Re-Pricing

**Original Estimate:**
- 10 files: ~3-4 hours
- SOLID + Clean Architecture: ~1 hour
- Documentation (comprehensive): ~0.5 hours
- ADRs + onboarding: ~0.5 hours
- **Total: ~5-6 hours**
- Rate: $345 / 5.5 hours = ~$63/hour (too low!)

**Adjusted Estimate:**
- 5 files: ~1.5-2 hours
- SOLID principles: ~0.5 hours
- Basic inline docs: ~0.25 hours
- Metrics report: ~0.25 hours
- **Total: ~2.5 hours**
- Rate: $200 / 2.5 hours = $80/hour (better!)

**Note:** Original pricing was already compressed. Scope reduction actually IMPROVES effective rate.

### Step 4: Presentation

**Adjusted Proposal at $200:**

```
VIBE CODE CLEANUP: FOCUSED REFACTORING PACKAGE

To meet your $200 budget, I'm proposing a focused approach targeting
your highest-priority code.

INCLUDED:
✓ Refactor up to 5 files or 1,000 LOC (you choose which files)
✓ Apply SOLID principles (Single Responsibility, Open/Closed, etc.)
✓ Inline code documentation explaining "why" behind changes
✓ Before/after complexity metrics (cyclomatic complexity, coupling)
✓ Summary report documenting improvements
✓ 1 round of revisions
✓ 2-day turnaround

DEFERRED (AVAILABLE AS PHASE 2 FOR $150):
✗ Additional 5 files (if needed after seeing Phase 1 results)
✗ Architecture Decision Records (ADRs)
✗ Developer onboarding guide
✗ Second revision round

OUTCOME:
With 5 files refactored, you'll see immediate improvement in your most
critical code. Typical results: 40-60% complexity reduction in targeted
files, clearer naming, better structure.

After Phase 1, you can evaluate whether to add Phase 2 (remaining files
+ documentation). Many clients find Phase 1 solves their immediate pain,
and Phase 2 becomes "nice to have but not urgent."

NEXT STEPS:
1. Identify your 5 highest-priority files (I can help prioritize)
2. Sign adjusted proposal
3. 2-day turnaround from access granted

Ready to transform your most painful code?
```

**Result:**
- Meets $200 budget
- Delivers core value (refactored critical code)
- Preserves expansion opportunity ($150 Phase 2)
- Maintains quality standards
- Improves effective hourly rate vs. original

---

## What NOT to Cut (Quality Standards)

**Never Sacrifice:**

### 1. Core Functionality
- Don't deliver half-working solution
- Don't skip critical features
- Don't compromise user flows
- Cut entire features instead

### 2. Security
- Authentication must work properly
- Authorization cannot be "added later"
- Data validation is non-negotiable
- Security is not optional polish

### 3. Testing (Critical Paths)
- Core features must be tested
- User authentication must work
- Data integrity must be verified
- Can reduce test coverage, but not eliminate

### 4. Documentation (Minimum)
- Code comments for complex logic
- Basic setup/deployment instructions
- API documentation if applicable
- Can reduce comprehensiveness, not remove entirely

### 5. Error Handling
- User-facing errors must be handled gracefully
- Data loss prevention is critical
- Can reduce edge case handling, but not core paths

**Example: WRONG Scope Reduction**

```
❌ BAD:
"To meet budget, I'll skip testing and documentation. You'll get the
code, and we can add that later if needed."

Why Bad: Delivers incomplete, potentially broken solution. Sets bad
precedent. Quality suffers.
```

**Example: RIGHT Scope Reduction**

```
✓ GOOD:
"To meet budget, we'll build Features A and B with full testing and
documentation. Feature C (reporting dashboard) will be deferred to
Phase 2."

Why Good: Delivers complete, working solution for reduced scope.
Quality maintained.
```

---

## Communication Framework

### Email Template: Scope Adjustment Proposal

```
Subject: Adjusted Proposal to Meet $[X] Budget - [Project Name]

Hi [Client],

I've adjusted the scope to meet your $[X] budget while maintaining
quality standards.

SCOPE COMPARISON:

Original Proposal ($[ORIGINAL]):
• [Feature 1]
• [Feature 2]
• [Feature 3]
• [Feature 4]
• [Feature 5]

Adjusted Proposal ($[ADJUSTED]):
• [Feature 1] ✓
• [Feature 2] ✓
• [Feature 3] ✓
• [Feature 4] → Deferred to Phase 2
• [Feature 5] → Deferred to Phase 2

WHAT YOU'LL ACCOMPLISH:
With Features 1-3, you'll be able to:
- [Outcome A]
- [Outcome B]
- [Outcome C]

WHAT'S DEFERRED:
Features 4-5 provide [enhancement outcome]. These can be added in a
future phase for approximately $[AMOUNT].

TIMELINE:
Reduced scope = faster delivery: [X] weeks instead of [Y] weeks

MAINTAINS QUALITY:
All included features come with:
- Full testing
- Complete documentation
- [X] revision rounds
- [Support period]

Does this approach work for you? I'm confident this delivers strong
value within your budget while preserving expansion options.

Let me know if you'd like to discuss further!

Best,
[Your Name]
```

### Conversation Script: Discussing Scope Reduction

```
YOU: "I've reviewed your $[X] budget, and I can definitely work within
that. The question is what to prioritize.

Looking at the original proposal, we have [list features]. Which of
these are absolutely critical for your launch?"

CLIENT: [Identifies critical features]

YOU: "Perfect. So if we focus on [critical features] and defer
[nice-to-haves], I can deliver that for $[adjusted price].

Here's what that looks like:
[Walk through adjusted scope]

The deferred items would be approximately $[amount] if you want to add
them after seeing the core system in action.

With this approach, you'd be able to [core outcome], but not [deferred
outcome] initially. Does that solve your immediate problem?"

CLIENT: "What about [specific deferred feature]?"

YOU: "Great question. [Feature] is definitely valuable, but here's the
trade-off: including it would bring us back to $[higher price] because
it requires [work involved].

Three options:
1. Include [feature] now, total becomes $[higher price]
2. Defer [feature] to Phase 2 (focused budget now, expand later)
3. Include [feature] but remove [different feature] instead

What feels right for your priorities and budget?"
```

---

## Phased Delivery in Detail

**Benefits of Phasing:**
- Fits budget constraints
- Proves value before full investment
- Allows learning and iteration
- Reduces risk for both parties
- Builds trust incrementally

**How to Structure Phases:**

### Phase Structure Framework

**Phase 0: Planning (Often free/included)**
- Requirements gathering
- BRD creation
- Technical planning
- Cost: Minimal or included in Phase 1

**Phase 1: MVP (Minimum Viable Product)**
- Core features only
- Solves primary problem
- Delivers measurable value
- Cost: 30-50% of total budget
- Timeline: 2-4 weeks typical

**Phase 2: Enhancements**
- Nice-to-have features
- Improved UX/polish
- Additional integrations
- Cost: 30-40% of total budget
- Timeline: 2-3 weeks typical

**Phase 3: Optimization**
- Performance improvements
- Analytics/reporting
- Advanced features
- Cost: 20-30% of total budget
- Timeline: 1-2 weeks typical

### Example: E-commerce Platform

**Total Project: $15,000, 8 weeks**

**Client Budget Constraint: $6,000 available now**

**Phased Approach:**

**Phase 1 (Now) - $6,000:**
- Product catalog (display only)
- Shopping cart functionality
- Checkout with Stripe integration
- Basic order management
- Timeline: 3 weeks
- Outcome: Can sell products online

**Phase 2 (Month 2) - $5,000:**
- User accounts and profiles
- Order history
- Wishlist functionality
- Email notifications
- Timeline: 2 weeks
- Outcome: Better customer experience

**Phase 3 (Month 3) - $4,000:**
- Admin dashboard
- Analytics and reporting
- Inventory management
- Advanced promotions/coupons
- Timeline: 2 weeks
- Outcome: Easier business operations

**Benefits:**
- Client launches revenue-generating site in 3 weeks
- Proves ROI before investing more
- Can adjust Phase 2/3 based on learnings
- Spreads cost over time
- You get steady work over 2-3 months

### Phased Delivery Email Template

```
Subject: Phased Delivery Approach - [Project Name]

Hi [Client],

To work within your current $[X] budget, I'm proposing a phased approach
that gets you launched quickly while spreading the full investment over
time.

PHASE 1 (NOW): $[X] - Your Current Budget
Timeline: [Weeks]
Includes:
• [Core Feature 1]
• [Core Feature 2]
• [Core Feature 3]

What you'll be able to do:
→ [Primary outcome]

PHASE 2 (LATER): $[Y] - When Budget Allows
Timeline: [Weeks]
Adds:
• [Enhancement 1]
• [Enhancement 2]
• [Enhancement 3]

What this enables:
→ [Enhanced outcome]

PHASE 3 (OPTIONAL): $[Z]
Timeline: [Weeks]
Adds:
• [Advanced Feature 1]
• [Advanced Feature 2]

What this enables:
→ [Advanced outcome]

TOTAL: $[X+Y+Z] (same as original proposal)

BENEFITS:
✓ Launch faster (Phase 1 in [weeks])
✓ Prove ROI before full investment
✓ Adjust later phases based on learnings
✓ Spread cost over [timeframe]
✓ Each phase delivers working functionality

Want to move forward with Phase 1?

Best,
[Your Name]
```

---

## Timeline Extension to Reduce Monthly Cost

**When to Use:**
- Same scope, same total price
- Client has cash flow constraints
- No urgent deadline
- You have flexible availability

**How It Works:**

**Original:**
- Full-time engagement: $5,000, 4 weeks
- Effective cost: $1,250/week

**Extended:**
- Part-time engagement: $5,000, 8 weeks
- Effective cost: $625/week

**Trade-offs:**

**Pros:**
- Easier monthly budget
- Same deliverables
- Lower intensity

**Cons:**
- Takes longer to complete
- Context switching (if you're on other projects)
- Delayed ROI for client

**Email Template:**

```
Subject: Extended Timeline Option - [Project Name]

Hi [Client],

I understand the $[X] total is within budget, but the timeline creates
cash flow challenges.

Here's an alternative approach:

ORIGINAL TIMELINE:
• Full-time engagement: [X] weeks
• Cost: $[TOTAL]
• Effective: $[WEEKLY] per week

EXTENDED TIMELINE:
• Part-time engagement: [Y] weeks (double the duration)
• Cost: $[TOTAL] (same total)
• Effective: $[WEEKLY/2] per week

This spreads the same investment over a longer period, reducing the
monthly cash flow impact.

TRADE-OFF:
You get the same deliverables, just over [Y] weeks instead of [X] weeks.
If there's no urgent deadline, this might fit your budget timing better.

Which timeline works better for you?

Best,
[Your Name]
```

---

## Decision Framework: How to Adjust Scope

```
┌─ Client Budget < Original Estimate ────────────────┐
│                                                    │
├─ Budget is what % of original?                     │
│  ├─ <50% → Likely walk away or minimal scope      │
│  ├─ 50-70% → Significant scope reduction needed   │
│  ├─ 70-85% → Moderate scope adjustment possible   │
│  └─ 85-100% → Minor scope adjustment or discount  │
│                                                    │
├─ Can scope be reduced proportionally?              │
│  ├─ NO → Try phased delivery instead              │
│  └─ YES → Continue below                          │
│                                                    │
├─ What type of reduction makes sense?               │
│  ├─ Feature reduction (remove entire features)    │
│  ├─ Depth reduction (less complex implementation) │
│  ├─ Phased delivery (split into stages)           │
│  └─ Timeline extension (reduce monthly cost)      │
│                                                    │
├─ Does adjusted scope still solve core problem?     │
│  ├─ NO → Not viable (walk away or find other way) │
│  └─ YES → Continue below                          │
│                                                    │
├─ Present adjusted proposal with:                   │
│  • Side-by-side comparison                        │
│  • Clear trade-offs explained                     │
│  • Path to add deferred features                  │
│  • Enthusiasm for adjusted scope                  │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## Common Mistakes to Avoid

### Mistake 1: Discounting Instead of Scope Reduction

**Wrong:**
```
"Okay, I'll do the full project for $3,000 instead of $5,000."
```

**Why Wrong:**
- Devalues your work
- Trains clients to negotiate
- Destroys profitability
- Sets bad precedent

**Right:**
```
"I can meet your $3,000 budget by focusing on core features [X, Y, Z].
Features [A, B] would be deferred to Phase 2."
```

### Mistake 2: Vague Scope Description

**Wrong:**
```
"We'll reduce the scope somewhat to fit your budget."
```

**Why Wrong:**
- Not specific
- Leads to misunderstandings
- Client expects more than you'll deliver

**Right:**
```
"Specifically, we'll include Features 1, 2, and 3. Features 4 and 5
are deferred. Here's exactly what you'll be able to do with Phase 1..."
```

### Mistake 3: Cutting Quality, Not Scope

**Wrong:**
```
"To hit your budget, I'll skip testing and reduce documentation."
```

**Why Wrong:**
- Delivers incomplete product
- Causes problems later
- Damages reputation

**Right:**
```
"To hit your budget, we'll build Features A and B fully (with testing
and docs). Feature C is deferred to Phase 2."
```

### Mistake 4: Not Explaining Trade-offs

**Wrong:**
```
"Here's what's included at the lower price: [list]"
```

**Why Wrong:**
- Client doesn't understand what they're giving up
- May be disappointed when they realize limitations

**Right:**
```
"With this adjusted scope, you'll be able to [outcome]. However, you
won't have [deferred outcome] until Phase 2. Is that acceptable for
your immediate needs?"
```

### Mistake 5: Not Creating Phase 2 Path

**Wrong:**
```
"We can add the other features later if you want."
```

**Why Wrong:**
- Vague
- No pricing guidance
- Makes Phase 2 feel optional when it may be necessary

**Right:**
```
"The deferred features can be added in Phase 2 for approximately $[X].
Timeline would be [Y] weeks. This is optional, but recommended if you
need [specific outcome]."
```

---

## Success Metrics

**Track These for Scope Adjustments:**

### Close Rate After Scope Adjustment
- Target: 70%+ close rate
- Measure: (Adjusted proposals accepted / Adjusted proposals sent) × 100
- Low rate signals: Adjustments too aggressive or client not serious

### Average Scope Reduction
- Target: Reduction % matches budget reduction %
- Measure: (Adjusted hours / Original hours) × 100
- Tracks: Are you maintaining hourly rate?

### Phase 2 Conversion Rate
- Target: 40%+ of Phase 1 clients purchase Phase 2
- Measure: (Phase 2 purchases / Phase 1 completions) × 100
- Indicates: Quality of Phase 1 work and client satisfaction

### Effective Hourly Rate
- Target: Maintain original rate (±10%)
- Measure: Final price / Actual hours worked
- Validates: Scope adjustment methodology

---

## Summary: Scope Adjustment Checklist

When client's budget is below your estimate:

- [ ] Calculate budget reduction percentage
- [ ] Identify core vs. nice-to-have features (impact/effort matrix)
- [ ] Determine which features to defer
- [ ] Verify adjusted scope solves core problem
- [ ] Calculate new estimate (maintain hourly rate)
- [ ] Create side-by-side comparison
- [ ] Explain trade-offs clearly
- [ ] Define Phase 2 path and pricing
- [ ] Present with enthusiasm for adjusted scope
- [ ] Document agreed adjustments in writing

**Remember:**
- Scope ↓ = Price ↓ (proportionally)
- Never cut quality, cut features
- Always create path to add deferred items
- Focus on core value delivery
- Maintain your hourly rate

**Master scope adjustment, and you convert budget objections into closed deals.**

---

## Related Resources

- `objection-handling.md` - Handling "budget is only $X" objection
- `re-pricing-guidance.md` - When to discount vs. adjust scope
- `walking-away.md` - When budget is too low to work with
- `README.md` - Negotiation overview and principles
