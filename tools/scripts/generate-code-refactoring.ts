#!/usr/bin/env tsx
/**
 * Generate code-refactoring listing for P0 launch
 */
import fs from 'fs/promises';
import path from 'path';
import { nanoid } from 'nanoid';
import { generateCopyVariations } from '../generators/copy.generator.js';
import { generateImagePrompts } from '../generators/image.generator.js';

async function main() {
  console.log('🚀 Generating Code Refactoring (Vibe Code Cleanup) Listing...\n');

  // Generate copy variations
  console.log('📝 Generating copy variations...');
  const variations = await generateCopyVariations({
    category: 'code-refactoring',
    notes: 'Best practices guide integration. Premium positioning. Enterprise focus.'
  });

  // Select the professional variation
  const selectedCopy = variations.find(v => v.tone === 'professional') || variations[0];

  console.log('\n✅ Selected Copy Variation:');
  console.log(`Tone: ${selectedCopy.tone}`);
  console.log(`Title: ${selectedCopy.title}`);
  console.log(`Description (first 200 chars): ${selectedCopy.description.substring(0, 200)}...\n`);

  // Generate image prompts
  console.log('🎨 Generating image prompts...');
  const imagePrompts = await generateImagePrompts('code-refactoring', selectedCopy.title);

  // Create the listing object
  const listing = {
    id: `listing-${nanoid(10)}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: 'draft',
    version: 1,
    category: 'code-refactoring',
    tags: ['vibe-code-cleanup', 'premium', 'enterprise', 'clean-architecture', 'p0'],
    keywords: selectedCopy.search_tags,
    title: selectedCopy.title,
    description: selectedCopy.description,
    search_tags: selectedCopy.search_tags,
    faqs: [
      {
        question: 'What is Clean Architecture and how is it different from just "clean code"?',
        answer: 'Clean Architecture is an enterprise-grade architectural pattern that organizes code into distinct layers (domain, application, infrastructure) with clear dependencies. While "clean code" focuses on readability and naming, Clean Architecture ensures your codebase is maintainable, testable, and adaptable to change. Our refactoring includes full architectural transformation, not just cosmetic improvements.'
      },
      {
        question: 'How do you measure the "3x faster development" claim?',
        answer: 'We provide before/after metrics including: cyclomatic complexity (code complexity), coupling metrics (dependencies), and velocity measurements (features per sprint). In our experience, reducing technical debt through Clean Architecture patterns typically results in 2-4x faster feature development. We document these metrics in your deliverable report.'
      },
      {
        question: 'Can I see your methodology before ordering?',
        answer: 'Yes! Our complete methodology is public: @matthewkerns/software-development-best-practices-guide on GitHub/npm. You can audit our approach to naming conventions, function design, error handling, refactoring patterns, and architectural principles before making a purchase decision.'
      }
    ],
    requirements: [
      'Codebase size (lines of code or number of files)',
      'Current biggest pain points (slow development, frequent bugs, hard to modify?)',
      'Technology stack (React, Node.js, Python, etc.)',
      'Desired outcome (what changes after refactoring?)',
      'Timeline constraints (if any)'
    ],
    packages: {
      basic: {
        name: 'Basic',
        description: 'Essential Code Cleanup',
        price: 145,
        delivery_days: 2,
        revisions: 1,
        features: [
          'Up to 3 files or 500 lines refactored',
          'SOLID principles implementation',
          'Inline code documentation',
          'Before/after complexity metrics',
          'Refactoring summary report'
        ]
      },
      standard: {
        name: 'Standard',
        description: 'Professional Refactoring',
        price: 345,
        delivery_days: 3,
        revisions: 2,
        features: [
          'Up to 10 files or 2000 lines refactored',
          'Clean Architecture patterns',
          'SOLID + DRY principles',
          'Comprehensive documentation',
          'Before/after metrics report',
          'Architecture decision records (ADRs)',
          'Developer onboarding guide'
        ]
      },
      premium: {
        name: 'Premium',
        description: 'Enterprise Transformation',
        price: 695,
        delivery_days: 5,
        revisions: 3,
        features: [
          'Up to 20 files or 5000 lines refactored',
          'Full Clean Architecture implementation',
          'Domain-driven design patterns',
          'Complete documentation suite',
          'Detailed metrics & ROI analysis',
          'Architecture decision records',
          'Team knowledge transfer session',
          'Future roadmap recommendations',
          'Best practices guide integration'
        ]
      }
    },
    assets: {
      hero_image: {
        type: 'image',
        prompt: imagePrompts.hero
      },
      thumbnail: {
        type: 'image',
        prompt: imagePrompts.thumbnail
      },
      gallery: imagePrompts.gallery.map(prompt => ({
        type: 'image' as const,
        prompt
      }))
    },
    notes: `P0 Priority listing for launch.

Key Differentiators:
- Best practices repository integration (@matthewkerns/software-development-best-practices-guide)
- Measurable ROI (3x faster development)
- Clean Architecture (not just clean code)
- Premium positioning ($145-695 vs competitor's $25-120)

Competitor: umair_ale3 (generic positioning, low pricing)
Our Moat: Public repository proves expertise, hard to replicate

Launch Strategy:
1. Include GitHub link in description
2. Emphasize measurable ROI
3. Target enterprise clients
4. Premium pricing justified by methodology

Reference: data/research/competitor-code-refactoring-analysis.md`,
    reference_implementations: [
      '~/workspace/software-development-best-practices-guide',
      'https://github.com/matthewkerns/software-development-best-practices-guide'
    ]
  };

  // Create directory structure
  const listingDir = path.join(
    process.cwd(),
    'data',
    'listings',
    'draft',
    'code-refactoring-vibe-cleanup'
  );

  await fs.mkdir(listingDir, { recursive: true });

  // Save listing.json
  const listingPath = path.join(listingDir, 'listing.json');
  await fs.writeFile(listingPath, JSON.stringify(listing, null, 2));

  // Create README.md with formatted version
  const readmePath = path.join(listingDir, 'README.md');
  const readme = `# Code Refactoring - Vibe Code Cleanup

**Status:** Draft (P0 Priority)
**Category:** code-refactoring
**Created:** ${new Date().toISOString().split('T')[0]}

## Title

${selectedCopy.title}

## Description

${selectedCopy.description}

## Pricing

| Package | Price | Delivery | Revisions | Key Features |
|---------|-------|----------|-----------|--------------|
| **Basic** | $${listing.packages.basic.price} | ${listing.packages.basic.delivery_days} days | ${listing.packages.basic.revisions} | Essential cleanup (up to 3 files) |
| **Standard** | $${listing.packages.standard.price} | ${listing.packages.standard.delivery_days} days | ${listing.packages.standard.revisions} | Professional refactoring (up to 10 files) |
| **Premium** | $${listing.packages.premium.price} | ${listing.packages.premium.delivery_days} days | ${listing.packages.premium.revisions} | Enterprise transformation (up to 20 files) |

## Search Tags

${selectedCopy.search_tags.map(tag => `- ${tag}`).join('\n')}

## FAQs

${listing.faqs.map((faq, i) => `### ${i + 1}. ${faq.question}\n\n${faq.answer}`).join('\n\n')}

## Image Prompts

### Hero Image
\`\`\`
${imagePrompts.hero}
\`\`\`

### Thumbnail
\`\`\`
${imagePrompts.thumbnail}
\`\`\`

### Gallery
${imagePrompts.gallery.map((p, i) => `${i + 1}. \`${p}\``).join('\n')}

## Competitive Advantage

**vs umair_ale3 (competitor):**
- ✅ Best-practices repository (public GitHub)
- ✅ 3x faster development (measurable)
- ✅ Clean Architecture (enterprise-grade)
- ✅ Premium pricing justified ($145-695 vs $25-120)
- ✅ Transparency moat (audit methodology before buying)

## Next Steps

1. [ ] Generate hero image using prompt above
2. [ ] Create before/after code example
3. [ ] Record 30-second methodology video
4. [ ] Publish listing to Fiverr
5. [ ] Track impressions/clicks daily
6. [ ] Optimize based on CTR

## Files

- \`listing.json\` - Full listing data (ready for API integration)
- \`README.md\` - This file (human-readable version)
- \`STRATEGY.md\` - Competitive positioning strategy

## References

- Competitor Analysis: \`data/research/competitor-code-refactoring-analysis.md\`
- Best Practices Guide: https://github.com/matthewkerns/software-development-best-practices-guide
`;

  await fs.writeFile(readmePath, readme);

  // Create STRATEGY.md with competitive positioning
  const strategyPath = path.join(listingDir, 'STRATEGY.md');
  const strategy = `# Launch Strategy: Code Refactoring (Vibe Code Cleanup)

## P0 Priority Rationale

This listing is our **first P0 launch** because:

1. **Strong competitive moat** - Best-practices repository is public and hard to replicate
2. **Premium pricing** - $145-695 range = high value per order
3. **Proven demand** - Competitor has established market (umair_ale3)
4. **Unique positioning** - Only listing linking to public methodology
5. **Measurable ROI** - 3x development speed claim backed by metrics

## Competitive Positioning

### Our Advantages

| Aspect | Competitor (umair_ale3) | Us (Vibe Code Cleanup) |
|--------|------------------------|------------------------|
| **Methodology** | Generic "clean code" | Clean Architecture + public repo |
| **Pricing** | $25-120 (bargain) | $145-695 (premium) |
| **ROI** | Vague "improved readability" | 3x faster development (measured) |
| **Proof** | SOLID principles claim | GitHub repository link |
| **Scope** | "Complete refactoring" | Clear file/LOC limits per package |

### Why Premium Pricing Works

**Value Justification:**
- 3x dev speed = $X,XXX saved per month (ROI calculator)
- Best-practices repo = transparent methodology (trust)
- Clean Architecture = enterprise-grade (positioning)
- Before/after metrics = accountability (proof)

**Target Clients:**
- Mid-size startups ($5-20M revenue)
- Enterprise teams with technical debt
- CTOs/Engineering Managers (decision makers)
- Companies with 3+ developers

## Launch Checklist

### Pre-Launch (Week 1)
- [x] Generate listing copy
- [x] Create pricing packages
- [x] Write FAQs
- [ ] Generate hero image (before/after code)
- [ ] Create thumbnail
- [ ] Record methodology video (30s)

### Launch (Week 2)
- [ ] Publish listing at premium pricing
- [ ] Share in relevant communities (Reddit, HN, Twitter)
- [ ] Monitor impressions/CTR daily
- [ ] Respond to questions within 1 hour

### Post-Launch (Week 3-4)
- [ ] Collect first 3 reviews (critical for credibility)
- [ ] A/B test title variations
- [ ] Adjust pricing if CTR < 3%
- [ ] Add testimonials to description

## Success Metrics

### Week 1-2 Targets
- **500+ impressions** (code refactoring = high search volume)
- **5%+ CTR** (premium filters serious buyers)
- **1-2 orders** ($145-345 range)
- **5-star reviews** (critical for premium credibility)

### Month 1 Targets
- **3-5 orders** total
- **$500-2000 revenue**
- **100% 5-star reviews**
- **Level 1 Seller** status (if eligible)

## Risk Mitigation

### Price Resistance

**Objection:** "Why 5x more than competitor?"

**Response:**
> "Our methodology is transparent (check our GitHub repo). We provide measurable ROI (3x faster development). You're not just paying for refactoring—you're getting a proven system that reduces technical debt long-term."

### Scope Creep

**Prevention:**
- Clear file/LOC limits per package
- Basic = 3 files / 500 LOC
- Standard = 10 files / 2000 LOC
- Premium = 20 files / 5000 LOC
- Anything beyond = custom quote

### Delivery Expectations

**Manage expectations:**
- "Professional-grade, not perfect"
- "We prioritize maintainability over cleverness"
- "Refactoring is iterative—this is Phase 1"

## Next Actions

1. **Generate images** using prompts in listing.json
2. **Record video** explaining Clean Architecture benefits
3. **Publish listing** with premium pricing
4. **Share strategically** in developer communities
5. **Monitor daily** for first 7 days

**Timeline:** Launch within 7 days of commit date.
`;

  await fs.writeFile(strategyPath, strategy);

  console.log('\n✅ Listing Generated Successfully!\n');
  console.log(`📁 Location: ${listingDir}`);
  console.log(`\nFiles created:`);
  console.log(`  - listing.json (full data)`);
  console.log(`  - README.md (human-readable)`);
  console.log(`  - STRATEGY.md (launch plan)`);
  console.log(`\n🎯 Next Steps:`);
  console.log(`  1. Review listing in: ${listingDir}`);
  console.log(`  2. Generate hero image using prompt`);
  console.log(`  3. Update ROADMAP.md (code-refactoring = P0)`);
  console.log(`  4. Publish to Fiverr\n`);
}

main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
