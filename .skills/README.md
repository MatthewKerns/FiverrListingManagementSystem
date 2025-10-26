# Fiverr Listing Management Skills

This directory contains Claude Skills for systematic Fiverr listing creation and management. Each skill is a self-contained module that guides specific aspects of the listing workflow.

## What are Claude Skills?

Claude Skills are structured knowledge modules that:
- 📚 Provide specialized expertise for specific tasks
- 🔄 Are composable and portable across Claude platforms
- ⚡ Load efficiently (30-50 tokens per skill)
- 🎯 Focus on actionable workflows, not just reference docs

## Available Skills

### 1. Listing Generator
**Purpose:** Create complete Fiverr listings using the mandatory 4-file pattern

**Files:**
- `listing.json` - Complete Fiverr listing data (7-8 KB)
- `README.md` - Human-readable overview (4-5 KB)
- `STRATEGY.md` - Launch strategy and positioning (4-5 KB)
- `QUESTIONNAIRE.md` - Comprehensive service questionnaire (15+ KB)

**Usage:**
```
"Help me create a new [service-category] listing"
"Generate listing for [service-name]"
"Create complete listing package for [category]"
```

**Dependencies:** None (foundational skill)

**Reference Implementation:** `data/listings/draft/code-refactoring-vibe-cleanup/`

---

### 2. Competitive Analysis
**Purpose:** Analyze competitor listings to identify gaps, moats, and pricing opportunities

**Key Features:**
- Competitor research framework
- Gap analysis methodology
- Competitive moat patterns
- Market positioning strategies

**Usage:**
```
"Analyze competitors for [service-category]"
"Find competitive gaps in [niche]"
"What moats can I build for [service]?"
```

**Dependencies:** None

**Outputs:**
- Competitor comparison tables
- Gap analysis reports
- Moat identification
- Pricing benchmarks

---

### 3. Pricing Strategy
**Purpose:** Determine optimal value-based pricing with premium justification and ROI calculations

**Key Features:**
- Value-based pricing formulas (NOT time-based)
- Competitor multiple calculations (2-8x)
- ROI calculators for clients
- Three-tier package strategies
- Scope limit templates

**Usage:**
```
"Help me price a [service-category] listing"
"Calculate ROI for [service] pricing"
"Justify premium pricing for [service]"
```

**Dependencies:** competitive-analysis

**Pricing Ranges:**
- Quick fixes: $95-195
- Implementation: $195-395
- Complex integration: $295-695
- Consulting: $395-1,595

---

### 4. Copy Optimizer
**Purpose:** Improve listing copy with proven frameworks, pain point targeting, and conversion optimization

**Key Features:**
- 3 title tone variations (urgent, professional, friendly)
- Problem-Agitate-Solve framework
- Trust signal optimization
- 5-tag search optimization strategy
- FAQ conversion optimization

**Usage:**
```
"Optimize copy for [listing-name]"
"Improve title for [service]"
"Write compelling description for [category]"
```

**Dependencies:** listing-generator, competitive-analysis

**Title Formulas:**
- **Urgent:** "I will [action] in [timeframe]"
- **Professional:** "I will [transform/implement] using [methodology]"
- **Friendly:** "I will help you [outcome]"

---

### 5. Questionnaire Guide
**Purpose:** Guide completion of the comprehensive 10-section service questionnaire

**10 Required Sections:**
1. **Service Definition** - Problem solved, ideal client, unique approach
2. **Deliverables** - Exact client receives, tools used, file formats
3. **Process & Timeline** - Step-by-step workflow, time allocation
4. **Pricing Strategy** - Price points, tier logic, competitor comparison
5. **Competitive Advantage** - Unique moats, proof, case studies
6. **Target Audience** - Industries, company sizes, decision makers
7. **FAQs & Objections** - Common questions, scope handling
8. **Marketing & Positioning** - Value proposition, keywords, imagery
9. **Delivery & Communication** - How work is delivered, revision policy
10. **Risk Management** - Failure modes, quality assurance, refund policy

**Usage:**
```
"Help me complete questionnaire for [service-name]"
"Guide me through the 10 sections for [listing]"
"Review my questionnaire for completeness"
```

**Dependencies:** listing-generator, competitive-analysis, pricing-strategy

**Reference:** `data/listings/draft/code-refactoring-vibe-cleanup/QUESTIONNAIRE.md` (15.5 KB)

---

## Skill Workflow

### Creating a New Listing (Recommended Order)

```mermaid
graph TD
    A[Start: New Listing Idea] --> B[Competitive Analysis]
    B --> C[Questionnaire Guide]
    C --> D[Pricing Strategy]
    D --> E[Copy Optimizer]
    E --> F[Listing Generator]
    F --> G[Complete 4-File Package]
```

**Step-by-step:**

1. **Competitive Analysis** (30-60 min)
   - Research 3-5 competitors
   - Identify gaps and moats
   - Document in `data/research/competitor-[category]-analysis.md`

2. **Questionnaire Guide** (2-4 hours)
   - Complete all 10 sections thoroughly
   - Be specific, not generic
   - Quantify everything
   - Document pain points

3. **Pricing Strategy** (30-60 min)
   - Calculate value-based pricing
   - Set scope limits (CRITICAL)
   - Create ROI calculator
   - Justify premium positioning

4. **Copy Optimizer** (1-2 hours)
   - Write 3 title variations
   - Create compelling description
   - Optimize 5 search tags
   - Write 3+ FAQs

5. **Listing Generator** (1-2 hours)
   - Generate `listing.json`
   - Write `README.md`
   - Create `STRATEGY.md`
   - Finalize `QUESTIONNAIRE.md`

**Total Time Investment:** 5-10 hours for complete, high-quality listing

---

## Quality Checklist

Before launching any listing, ensure:

### ✅ Questionnaire Completeness
- [ ] All 10 sections answered thoroughly
- [ ] Specific examples (not generic claims)
- [ ] Quantified metrics and outcomes
- [ ] Competitor comparison table
- [ ] Risk mitigation documented
- [ ] Clear next steps defined

### ✅ Pricing Justification
- [ ] Clear scope limits preventing creep
- [ ] Premium positioning justified
- [ ] Value-based (not time-based)
- [ ] Three-tier value ladder
- [ ] ROI calculation for clients
- [ ] Competitive differentiation shown

### ✅ Copy Optimization
- [ ] Clear, specific value proposition
- [ ] Pain points addressed (not ignored)
- [ ] Unique differentiator highlighted
- [ ] Trust signals established
- [ ] Strong call to action
- [ ] Optimized search tags (5)
- [ ] FAQs address objections (3+)

### ✅ Listing Completeness
- [ ] `listing.json` validated against schema
- [ ] `README.md` includes all sections
- [ ] `STRATEGY.md` documents launch plan
- [ ] `QUESTIONNAIRE.md` 15+ KB comprehensive
- [ ] All links verified (GitHub repos, docs)
- [ ] Image prompts generated (3)

---

## Skill Architecture

Each skill follows this structure:

```
.skills/[skill-name]/
├── metadata.yaml       # Skill configuration
├── SKILL.md           # Comprehensive guide
└── scripts/           # Optional automation (future)
```

### metadata.yaml Format
```yaml
name: Skill Name
version: 1.0.0
description: One-line description
author: MatthewKerns
created: YYYY-MM-DD
category: category-type
tags:
  - tag1
  - tag2
dependencies:
  - other-skill
usage:
  - "Example usage 1"
  - "Example usage 2"
```

---

## Integration with Listing Structure

Skills guide the creation of listings in this structure:

```
data/listings/draft/[service-name]/
├── listing.json         # Generated with: listing-generator
├── README.md           # Optimized with: copy-optimizer
├── STRATEGY.md         # Informed by: competitive-analysis, pricing-strategy
└── QUESTIONNAIRE.md    # Guided by: questionnaire-guide
```

**Pain Points Documented In:**
- `QUESTIONNAIRE.md` Section 1 (Service Definition)
- `STRATEGY.md` Target Audience Pain Points
- `listing.json` description field (Problem-Agitate-Solve)

**Deliverables Documented In:**
- `QUESTIONNAIRE.md` Section 2 (Deliverables)
- `listing.json` packages.*.features
- `README.md` What You Get section

**Skills Used Documented In:**
- Each listing's README references which skills were used
- STRATEGY.md documents decision-making process

---

## Best Practices

### 1. Always Use Skills Systematically
**Don't:** Jump straight to writing listing.json
**Do:** Follow the workflow (competitive-analysis → questionnaire → pricing → copy → generator)

### 2. Reference Implementations
**Gold Standard:** `data/listings/draft/code-refactoring-vibe-cleanup/`
- 15.5 KB questionnaire
- Premium pricing (5-6x competitor)
- Public methodology moat
- Clear scope limits
- Measurable ROI (3x faster development)

### 3. Customize, Don't Template
**Don't:** Copy-paste generic answers
**Do:** Use skills as frameworks, then customize with specific details

### 4. Iterate Based on Market Feedback
- Track CTR, conversion rates
- A/B test copy variations
- Refine pricing monthly
- Update questionnaire with learnings

---

## Maintenance

### Adding New Skills
1. Create `.skills/[skill-name]/` directory
2. Write comprehensive `SKILL.md` (reference existing patterns)
3. Create `metadata.yaml` with proper dependencies
4. Update this README with new skill documentation
5. Test skill with example listing
6. Commit to repository

### Updating Existing Skills
1. Version bump in `metadata.yaml`
2. Update `SKILL.md` with new guidance
3. Test changes with draft listing
4. Update reference implementations if needed
5. Document changes in commit message

---

## Contributing

When creating or updating skills:
- **Be Specific:** Avoid generic advice, provide actionable frameworks
- **Include Examples:** Reference real implementations (code-refactoring)
- **Quantify:** Use metrics, not vague promises
- **Test:** Validate with actual listing creation
- **Document:** Update this README with any new patterns

---

## Resources

### Internal
- `CLAUDE.md` - Project documentation for AI assistants
- `ROADMAP.md` - P0/P1 listing priorities
- `data/research/` - Competitive analysis documents
- `data/listings/draft/` - Draft listings

### External
- [@matthewkerns/software-development-best-practices-guide](https://github.com/matthewkerns/software-development-best-practices-guide)
- Fiverr Seller Handbook
- Claude Skills Documentation (October 2025 release)

---

## Success Metrics

Track these metrics for each listing:

**Discovery Metrics:**
- Impressions (how many see your listing)
- CTR (clicks / impressions - target: 3-5%)

**Conversion Metrics:**
- Orders / Clicks (target: 5-10%)
- Average order value
- Package distribution (Basic/Standard/Premium)

**Quality Metrics:**
- Client satisfaction
- Revision requests
- Scope creep incidents
- Refund/cancellation rate

**Optimization:**
- Monthly review of underperforming listings
- A/B test copy variations
- Price adjustments based on demand
- Competitor monitoring

---

**Last Updated:** 2025-10-25
**Skills Version:** 1.0.0
**Total Skills:** 5
