# Questionnaire Guide Skill

## Purpose
Guide the completion of the comprehensive 10-section service questionnaire (QUESTIONNAIRE.md) that ensures thorough listing planning.

## When to Use
- Creating new listings (required for all)
- Planning service offerings
- Strategic positioning
- Risk assessment

## 10 Required Sections

### 1. Service Definition
**What to document:**
- Specific problem this service solves
- Ideal client profile (company size, industry, role)
- Unique approach differentiating you

**Key Questions:**
- What pain point does this address?
- Who experiences this pain most acutely?
- Why is your solution better than alternatives?

### 2. Deliverables
**What to document:**
- Exactly what client receives
- Tools and technologies used
- File formats delivered
- Deliverable breakdown by package tier

**Key Questions:**
- What files/assets are included?
- What format are deliverables in?
- How are they delivered (Git PR, ZIP, etc.)?

### 3. Process & Timeline
**What to document:**
- Step-by-step workflow
- Time allocation per step
- Client information needed upfront
- Communication checkpoints

**Key Questions:**
- What are the phases of work?
- How long does each phase take?
- When does client get updates?

### 4. Pricing Strategy
**What to document:**
- Why these specific price points
- Tier differentiation logic
- Competitor comparison table
- Value-based justification

**Key Questions:**
- Why can you charge this amount?
- How do tiers differ in value?
- What's the ROI for clients?

### 5. Competitive Advantage
**What to document:**
- What competitors don't offer
- Why clients should choose you
- Past results/case studies
- Unique moats

**Key Questions:**
- What can't competitors easily replicate?
- What proof do you have of superiority?
- What results have you achieved?

### 6. Target Audience
**What to document:**
- Industries served
- Company sizes (sweet spot)
- Technical skill level required
- Decision makers targeted

**Key Questions:**
- Who is ideal client?
- What size companies can afford you?
- What technical knowledge do they need?

### 7. FAQs & Objections
**What to document:**
- Common client questions
- Pricing objections with responses
- Scope creep handling
- Edge case policies

**Key Questions:**
- What do clients always ask?
- Why do they hesitate to buy?
- How do you prevent scope creep?

### 8. Marketing & Positioning
**What to document:**
- One-line value proposition
- Target keywords (primary, secondary, long-tail)
- Imagery/visual style
- Brand positioning

**Key Questions:**
- What's your elevator pitch?
- What keywords do clients search?
- What visual style represents you?

### 9. Delivery & Communication
**What to document:**
- How work is delivered
- Communication frequency
- Revision policy
- Post-delivery support

**Key Questions:**
- How do clients receive deliverables?
- How often do you communicate?
- What's included in revisions?

### 10. Risk Management
**What to document:**
- What could go wrong
- Quality assurance measures
- Refund/cancellation policy
- Mitigation strategies

**Key Questions:**
- What are failure modes?
- How do you ensure quality?
- What's your refund policy?

## Questionnaire Template

Use this structure for QUESTIONNAIRE.md:

```markdown
# Listing Creation Questionnaire: [Service Name]

**Service:** [Name]
**Category:** [category-type]
**Priority:** P0/P1
**Date:** [YYYY-MM-DD]

---

## 1. SERVICE DEFINITION

### What specific problem does this service solve?
[Detailed answer]

### Who is your ideal client for this service?
- **Primary:** [Description]
- **Secondary:** [Description]
- **Characteristics:**
  - [Trait 1]
  - [Trait 2]

### What makes your approach unique?
1. **[Differentiator 1]:** [Explanation]
2. **[Differentiator 2]:** [Explanation]

---

## 2. DELIVERABLES

### What exactly will the client receive?
**Basic Package ($X):**
- [Deliverable 1]
- [Deliverable 2]

**Standard Package ($X):**
- Everything in Basic, plus:
- [Additional deliverable 1]

**Premium Package ($X):**
- Everything in Standard, plus:
- [Additional deliverable 1]

### What tools/technologies do you use?
- **[Category 1]:** Tool 1, Tool 2
- **[Category 2]:** Tool 3, Tool 4

### What file formats will be delivered?
- [Format 1]
- [Format 2]

---

[Continue for all 10 sections...]

---

## SUMMARY

**Service:** [Name]
**Unique Angle:** [One-liner]
**Target Market:** [Description]
**Pricing:** $X/$Y/$Z ([positioning])
**Competitive Moat:** [Main differentiator]
**Launch Priority:** P0/P1

**Next Steps:**
1. [Step 1]
2. [Step 2]

---

**Questionnaire Completed:** [Date]
**Ready for Launch:** [Yes/No (pending what)]
```

## Best Practices

### Be Specific
**Vague:**
> "We deliver high-quality code"

**Specific:**
> "We deliver refactored code using SOLID principles + Clean Architecture, with before/after complexity metrics showing 40% reduction in cyclomatic complexity"

### Quantify Everything
- **Years experience:** "6+ years"
- **Results:** "3x faster development"
- **Scope:** "Up to 10 files or 2,000 LOC"
- **Timeline:** "3-day delivery"

### Address Objections Directly
Don't ignore elephant in room:
- "Why is this expensive?" → ROI calculation
- "How is this different?" → Unique moat
- "Can I trust you?" → Public methodology

### Include Proof
- Case studies
- Before/after examples
- Public repositories
- Client testimonials (if available)

## Reference Implementation

**Example:** `data/listings/draft/code-refactoring-vibe-cleanup/QUESTIONNAIRE.md`

**Size:** 15.5 KB (comprehensive!)

**Key Features:**
- All 10 sections completed thoroughly
- Competitor comparison tables
- ROI calculations for clients
- Specific objection handling
- Risk mitigation with refund policy

**Study this example** before creating questionnaires for new services.

## Integration

Questionnaire guides:
1. **listing.json** - Provides content for all fields
2. **README.md** - Summarizes key points
3. **STRATEGY.md** - Informs launch strategy
4. **Pricing** - Justifies pricing decisions

## Success Criteria

Complete questionnaire includes:
- ✅ All 10 sections answered thoroughly
- ✅ Specific examples (not generic)
- ✅ Quantified claims
- ✅ Competitor comparison
- ✅ Risk mitigation
- ✅ Clear next steps

## Next Steps

After completing questionnaire:
1. Review for completeness
2. Use answers to populate listing.json
3. Reference in STRATEGY.md
4. Update as you learn from market
5. Refine based on client feedback
