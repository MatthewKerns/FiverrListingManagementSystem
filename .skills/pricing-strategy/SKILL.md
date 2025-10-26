# Pricing Strategy Skill

## Purpose
Determine optimal pricing for Fiverr listings using value-based pricing, competitive positioning, and ROI calculations.

## Context
Pricing is critical for positioning and profitability. This skill helps you:
- Price based on value delivered (not time spent)
- Justify premium pricing with moats
- Create tiered packages that guide upsells
- Calculate ROI for clients
- Position against competitors strategically

## When to Use This Skill
- Setting prices for new listings
- Adjusting existing listing prices
- Justifying premium positioning
- Creating package tiers
- Calculating client ROI

## Pricing Philosophy

### Value-Based Pricing (NOT Time-Based)

**Wrong Approach:**
- "This takes me 10 hours at $50/hour = $500"
- Race to the bottom
- Commoditization

**Right Approach:**
- "This saves client 20 hours/week = $1000+/week value"
- "3x faster development = $X,XXX/month saved"
- Price based on value delivered, not effort

### Premium Positioning Works When:
1. **Unique Moat:** Hard to replicate (public repository, years of methodology)
2. **Measurable ROI:** Specific metrics (3x faster, 60% less bugs)
3. **Transparency:** Can audit before buying (GitHub link)
4. **Enterprise-Grade:** Proper terminology (Clean Architecture vs "clean code")
5. **Complete Solution:** Not just deliverable (includes documentation, training)

## Pricing Tiers

### Three-Tier Strategy

**Basic Package:**
- **Purpose:** Proof of concept, small wins
- **Pricing:** 3-5x competitor's basic
- **Scope:** Limited but valuable (1-3 deliverables)
- **Target:** Risk-averse clients, first-time buyers
- **Example:** "Up to 3 files refactored, $145"

**Standard Package:**
- **Purpose:** Full professional solution
- **Pricing:** 5-7x competitor's standard
- **Scope:** Complete implementation
- **Target:** Serious clients with budget
- **Example:** "Up to 10 files + documentation, $345"

**Premium Package:**
- **Purpose:** Enterprise-grade with extras
- **Pricing:** 5-8x competitor's premium
- **Scope:** Everything + knowledge transfer
- **Target:** High-value clients, ongoing relationships
- **Example:** "Up to 20 files + training session, $695"

### Tier Differentiation

**Feature Ladder (Good):**
```
Basic:   3 features
Standard: 7 features
Premium:  12 features
```

**Value Ladder (Better):**
```
Basic:    Core implementation
Standard:  + Documentation + ADRs
Premium:   + Training + Ongoing support
```

**Outcome Ladder (Best):**
```
Basic:    "Get it working"
Standard:  "Professional-grade"
Premium:   "Enterprise transformation"
```

## Pricing Formulas

### Formula 1: Competitor Multiple
```
Your Price = Competitor Price × (2 to 8)

Justification needed for:
- 2x: Better quality, faster delivery
- 3-4x: Unique methodology, measurable ROI
- 5-6x: Strong moat (public repo, transparency)
- 7-8x: Enterprise positioning, complete solution
```

**Example (Code Refactoring):**
- Competitor: $25/$55/$120
- Us: $145/$345/$695
- Multiple: 5.8x / 6.3x / 5.8x
- Justification: Public methodology + 3x ROI + Clean Architecture

### Formula 2: Value-Based Calculation
```
Client Value Per Month = Time Saved × Hourly Rate
Annual Value = Monthly Value × 12
Your Price = 5-10% of Annual Value (one-time) or
             50-100% of Monthly Value (monthly)
```

**Example:**
- Service saves 10 hours/week = 40 hours/month
- Client's dev rate: $100/hour
- Monthly value: $4,000
- Annual value: $48,000
- Your price: $2,400-4,800 (one-time) or $2,000-4,000/month

### Formula 3: Market Positioning
```
Premium Positioning: Top 20% of market (5-10x median)
Standard Positioning: Top 50% of market (2-3x median)
Budget Positioning: Below median (0.5-1x median)
```

**Research median prices:**
1. Search Fiverr for your category
2. Note prices of top 10 sellers
3. Calculate median
4. Position accordingly

## Scope Limits (CRITICAL)

Every package MUST have clear scope limits to prevent:
- Scope creep
- Underpricing
- Client expectation mismatch
- Comparison shopping

### Scope Limit Templates

**File/Code Based:**
- "Up to 3 files or 500 lines of code"
- "Up to 10 files or 2,000 LOC"
- "Up to 20 files or 5,000 LOC"

**Feature Based:**
- "1 feature implementation (additional features = upsell)"
- "Core functionality only (no extras)"
- "MVP scope (full product = custom quote)"

**Time Based (Use Sparingly):**
- "2 hours of consultation"
- "1 week of support"
- "30-minute training session"

**Deliverable Based:**
- "Analysis report only (no implementation)"
- "Setup + basic config (no customization)"
- "Standard template (custom = additional fee)"

## ROI Calculator for Clients

Help clients justify your premium pricing:

### Development Velocity ROI
```
Before: 2 weeks per feature
After:  5 days per feature (2.8x faster)

Time saved per feature: 9 days
Features per year: 20
Days saved per year: 180 days
Cost per dev day: $500
Annual savings: $90,000

Your premium package: $695
ROI: 129x in year 1
```

### Technical Debt ROI
```
Current bug fix rate: 40% of dev time
After refactoring: 10% of dev time

Time saved: 30% of dev time
Team size: 3 developers
Hours saved: 3,600 hours/year
Cost per hour: $100
Annual savings: $360,000

Your premium package: $695
ROI: 518x in year 1
```

### Onboarding ROI
```
Current onboarding time: 3 months
After documentation: 2 weeks

Time saved: 10 weeks per new hire
New hires per year: 2
Total time saved: 20 weeks
Cost per week: $2,500
Annual savings: $50,000

Your standard package: $345
ROI: 145x in year 1
```

## Pricing Justification Templates

### Template 1: Transparency Moat
```
"While competitors charge $25-120, we price at $145-695 because our methodology
is fully transparent. You can audit our complete best-practices repository
before purchasing: [GitHub link]. This transparency took years to build and
ensures you're getting proven, battle-tested approaches—not generic promises."
```

### Template 2: Measurable ROI
```
"Our pricing reflects measurable value: clients typically see 3x faster
development velocity after refactoring. That's $X,XXX saved per month in
developer time. Our premium package pays for itself in 2-3 weeks."
```

### Template 3: Enterprise Positioning
```
"We specialize in enterprise-grade Clean Architecture (not just 'clean code').
This includes domain-driven design, architecture decision records, and team
knowledge transfer. Most competitors deliver code—we deliver sustainable systems."
```

### Template 4: Complete Solution
```
"Our packages include what competitors charge extra for: comprehensive
documentation, before/after metrics, onboarding guides, and training sessions.
You're not paying for code—you're investing in long-term team enablement."
```

## Suggested Pricing Ranges by Service

Based on `scripts/create-listing.ts` suggestions:

| Service | Basic | Standard | Premium |
|---------|-------|----------|---------|
| auth-fix | $125 | $295 | $595 |
| docker-setup | $125 | $245 | $495 |
| database-setup | $195 | $395 | $795 |
| code-refactoring | $145 | $345 | $695 |
| ai-integration | $295 | $595 | $1,195 |
| consulting-audit | $295 | $595 | $1,195 |
| consulting-ai | $395 | $795 | $1,595 |

**Principles:**
- Quick fixes: $95-195
- Implementation: $195-395
- Complex integration: $295-695
- Consulting: $395-1,595

## Price Testing Strategy

### A/B Testing Prices
1. Launch at premium pricing
2. Monitor CTR for 7 days
3. If CTR < 3%: Consider price adjustment OR improve copy
4. If CTR > 5%: Price is good or even low
5. Track conversion rate (views → orders)

### Price Adjustment Triggers

**Increase Price When:**
- Orders too high (can't keep up)
- Getting lowball clients
- CTR > 7% (could charge more)
- Competitors raised prices

**Decrease Price When:**
- Zero orders after 14 days
- CTR < 2% (price resistance)
- Lots of views, no contact
- Only getting Basic package orders

**Keep Price When:**
- Steady order flow
- 3-5% CTR
- Good client quality
- Profitable at current volume

## Common Pricing Mistakes

### Mistake 1: Race to Bottom
**Wrong:** "Competitor charges $25, I'll charge $20"
**Right:** "Competitor charges $25, I'll charge $145 with better value"

### Mistake 2: Hourly Thinking
**Wrong:** "This takes 10 hours at $50/hour = $500"
**Right:** "This saves client $5,000/month = worth $1,000+"

### Mistake 3: No Scope Limits
**Wrong:** "Complete refactoring" (infinite scope)
**Right:** "Up to 10 files refactored" (clear boundary)

### Mistake 4: Same Features, Different Price
**Wrong:** Basic/Standard/Premium have same features, just price difference
**Right:** Clear value ladder (features, outcomes, extras)

### Mistake 5: Pricing Too Low from Fear
**Wrong:** "No one will pay $500"
**Right:** "The right clients will pay $500 for $5,000 value"

## Integration with Listing Creation

When creating a listing:

1. **Run competitive analysis** (see competitive-analysis skill)
2. **Calculate value-based price** using ROI formulas
3. **Set scope limits** for each tier
4. **Justify premium pricing** in STRATEGY.md
5. **Document in QUESTIONNAIRE.md** pricing strategy section
6. **Include in listing.json** packages with clear limits

## Reference Implementation

**Example:** `data/listings/draft/code-refactoring-vibe-cleanup/`

**Pricing:** $145/$345/$695 (5-6x competitor)
**Scope Limits:** 3/10/20 files or 500/2000/5000 LOC
**Justification:** Public repository + 3x ROI + Clean Architecture
**Success:** Premium positioning with clear value

## Success Criteria

Good pricing strategy includes:
- ✅ Clear scope limits preventing creep
- ✅ Premium positioning justified
- ✅ Value-based (not time-based)
- ✅ Three-tier value ladder
- ✅ ROI calculation for clients
- ✅ Competitive differentiation
- ✅ Testing plan defined

## Next Steps

After setting pricing:
1. Document justification in STRATEGY.md
2. Include ROI calculator in QUESTIONNAIRE.md
3. Test with A/B for 7-14 days
4. Adjust based on CTR/conversion
5. Track competitor pricing monthly
