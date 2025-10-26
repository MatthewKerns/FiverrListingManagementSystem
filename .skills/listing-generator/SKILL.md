# Fiverr Listing Generator Skill

## Purpose
Generate complete, professional Fiverr service listings following the established 4-file pattern used in this project.

## Context
This skill helps create comprehensive Fiverr listings with:
- Complete listing data (listing.json)
- Human-readable overview (README.md)
- Launch strategy (STRATEGY.md)
- Service questionnaire (QUESTIONNAIRE.md)

## When to Use This Skill
- Creating new Fiverr service listings
- Need to follow the established 4-file pattern
- Want consistent, high-quality listing structure
- Require competitive positioning and strategic planning

## File Pattern (MANDATORY)

Every listing must be created in: `data/listings/draft/[service-name]/`

### Required Files

#### 1. listing.json
Complete Fiverr listing data ready for API integration.

**Required fields:**
```json
{
  "id": "listing-[unique-id]",
  "created_at": "ISO-8601 timestamp",
  "updated_at": "ISO-8601 timestamp",
  "status": "draft",
  "version": 1,
  "category": "service-category-type",
  "tags": ["tag1", "tag2", "priority"],
  "keywords": ["keyword1", "keyword2"],
  "title": "I will [specific value proposition]",
  "description": "Full markdown description",
  "search_tags": ["max", "5", "tags"],
  "faqs": [
    {
      "question": "Specific client concern?",
      "answer": "Detailed answer with proof/examples"
    }
  ],
  "requirements": ["What you need from client"],
  "packages": {
    "basic": {
      "name": "Package Name",
      "description": "Brief description",
      "price": 145,
      "delivery_days": 2,
      "revisions": 1,
      "features": ["Feature 1", "Feature 2"]
    },
    "standard": { /* ... */ },
    "premium": { /* ... */ }
  },
  "assets": {
    "hero_image": {
      "type": "image",
      "prompt": "Detailed DALL-E/Midjourney prompt"
    },
    "thumbnail": { /* ... */ },
    "gallery": [{ /* ... */ }]
  },
  "notes": "Internal notes, competitive analysis, P0/P1 priority",
  "reference_implementations": ["~/workspace/path", "https://github.com/..."]
}
```

**CRITICAL: Scope Limits**
- Every package MUST have clear scope limits
- Examples: "Up to 3 files", "Up to 500 LOC", "1 feature"
- Prevents scope creep

#### 2. README.md
Human-readable overview with:
- Header (status, category, created date)
- Title and description (formatted markdown)
- Pricing table comparing all 3 packages
- Search tags list
- FAQs (expanded)
- Image prompts
- Competitive advantage summary
- Next steps checklist
- References to other files

#### 3. STRATEGY.md
Launch plan with:
- P0/P1 priority rationale
- Competitive positioning table
- Pricing justification
- Target clients
- Launch checklist (pre-launch, launch, post-launch)
- Success metrics (Week 1-2, Month 1)
- Risk mitigation strategies
- Content calendar
- Next actions with timeline

#### 4. QUESTIONNAIRE.md
Comprehensive service planning with 10 sections:
1. Service Definition
2. Deliverables
3. Process & Timeline
4. Pricing Strategy
5. Competitive Advantage
6. Target Audience
7. FAQs & Objections
8. Marketing & Positioning
9. Delivery & Communication
10. Risk Management

## Best Practices

### Title Formulas
- **Urgent:** "I will [action] in [timeframe]"
- **Professional:** "I will [transform/implement] using [methodology]"
- **Friendly:** "I will help you [outcome]"

### Description Structure
1. **Opening Hook:** Transform [pain point] into [benefit]
2. **What You Get:** Bullet points with emojis
3. **Why Choose Me:** Credibility signals
4. **Technologies:** List relevant tech stack
5. **Important:** Call to contact before ordering

### Pricing Tiers
- **Basic:** Proof of concept (small scope)
- **Standard:** Professional solution (medium scope)
- **Premium:** Enterprise-grade (large scope + extras)

**Premium positioning works when:**
- Public methodology (transparency)
- Measurable ROI (3x faster, etc.)
- Unique moat (hard to replicate)
- Clear scope limits (prevents comparisons)

### FAQs (Minimum 3)
Address specific objections:
1. "What makes you different?" → Unique methodology
2. "How do you measure results?" → Specific metrics
3. "Can I see proof?" → Reference repository/case study

## Reference Implementation

**Example:** `data/listings/draft/code-refactoring-vibe-cleanup/`

Study this for:
- Complete 4-file structure
- Premium pricing justification ($145-695)
- Competitive moat (best-practices repository)
- Comprehensive questionnaire (15.5 KB)
- Clear scope limits (3/10/20 files)

## Quality Checklist

Before marking listing "complete":

**listing.json:**
- [ ] All required fields present
- [ ] 3+ FAQs addressing objections
- [ ] Clear scope limits in ALL packages
- [ ] Image prompts detailed
- [ ] Notes include competitive analysis

**README.md:**
- [ ] Pricing table formatted
- [ ] Competitive advantage explained
- [ ] Next steps checklist
- [ ] Links to STRATEGY.md, QUESTIONNAIRE.md

**STRATEGY.md:**
- [ ] Launch timeline (7-14 days)
- [ ] Success metrics defined
- [ ] Risk mitigation documented
- [ ] Promotion plan included

**QUESTIONNAIRE.md:**
- [ ] All 10 sections completed
- [ ] Competitor comparison table
- [ ] Target audience specific
- [ ] Refund policy included

## Common Patterns

### Service Categories
Supported categories in this system:
- auth-fix, docker-setup, database-setup
- clerk-convex-setup, convex-setup
- email-setup, deployment, ai-integration
- consulting-audit, consulting-ai
- code-refactoring (see reference)
- And more... (check schemas/listing.schema.ts)

### Competitive Moats
Examples of strong differentiators:
- Public best-practices repository (transparency)
- Measurable ROI (3x faster, quantified)
- Enterprise-grade methodology (Clean Architecture)
- Before/after metrics (accountability)
- Knowledge transfer (not just deliverable)

### Scope Limit Templates
- "Up to X files or Y lines of code"
- "1 feature implementation"
- "Initial setup only (no ongoing support)"
- "Analysis of existing code (no implementation)"

## Output Format

When generating a listing, create all 4 files in sequence:

1. **listing.json** - Start here (most structured)
2. **README.md** - Generate from listing.json data
3. **STRATEGY.md** - Competitive analysis + launch plan
4. **QUESTIONNAIRE.md** - Comprehensive planning (most detailed)

## Integration with Project

This skill works with:
- Best-practices-guide package (@matthewkerns/software-development-best-practices-guide)
- Competitive analysis docs (data/research/)
- Existing listing templates (generators/copy.generator.ts)
- Pricing suggestions (scripts/create-listing.ts)

## Success Criteria

A successful listing includes:
- ✅ Professional, compelling copy
- ✅ Clear value proposition
- ✅ Defined scope limits (no ambiguity)
- ✅ Competitive positioning
- ✅ Strategic launch plan
- ✅ Measurable success metrics
- ✅ Risk mitigation strategies
- ✅ Complete documentation

## Next Steps After Generation

1. Review all 4 files for completeness
2. Generate images using prompts in listing.json
3. Create case study or before/after example
4. Set launch date and track in ROADMAP.md
5. Monitor performance after publishing
