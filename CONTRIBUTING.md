# Contributing to the Developer-Client Engagement System

> Help us build the most comprehensive freelance operations system for developers

**Thank you for your interest in improving this system!** This guide will help you contribute effectively, whether you're fixing a typo, adding a new playbook, or sharing a complete service workflow.

---

## Table of Contents

1. [How to Contribute](#how-to-contribute)
2. [Types of Contributions](#types-of-contributions)
3. [Adding New Service Categories](#adding-new-service-categories)
4. [Improving Playbooks](#improving-playbooks)
5. [Creating Examples](#creating-examples)
6. [Documentation Standards](#documentation-standards)
7. [Code Quality Standards](#code-quality-standards)
8. [Testing Approach](#testing-approach)
9. [Pull Request Process](#pull-request-process)
10. [Coding Conventions](#coding-conventions)

---

## How to Contribute

### Quick Start

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/improved-negotiation-playbook`)
3. **Make your changes** following the standards below
4. **Test your changes** (run existing services, verify documentation)
5. **Commit with descriptive messages** (see [commit conventions](#commit-conventions))
6. **Push and create a pull request**

### Before You Start

- **Read the system first** - Study `docs/GETTING_STARTED.md` and `examples/vibe-code-cleanup/`
- **Check existing issues** - See if someone is already working on it
- **Discuss major changes** - Open an issue before significant rewrites

---

## Types of Contributions

### 1. Documentation Improvements

**Examples:**
- Fix typos or unclear explanations
- Add missing sections to playbooks
- Improve onboarding instructions
- Add diagrams or visual aids

**Where to contribute:**
- `docs/` - System documentation
- `playbooks/*/README.md` - Stage overviews
- `README.md` - Main project overview

**Quality bar:**
- Clear, actionable language
- Specific examples (not generic advice)
- Consistent formatting with existing docs

### 2. Playbook Enhancements

**Examples:**
- Add new response templates to lead capture
- Improve objection handling scripts
- Add service-specific question frameworks
- Expand change order examples

**Where to contribute:**
- `playbooks/02-lead-capture/` - Response templates
- `playbooks/03-onboarding-call/` - Discovery questions
- `playbooks/05-proposal-negotiation/` - Objection handling
- `playbooks/08-change-management/` - Change order templates

**Quality bar:**
- Based on real client interactions (not theoretical)
- Specific to context (not generic)
- Includes expected outcomes
- Template-ready (copy-paste usable)

### 3. Service Category Additions

**Examples:**
- Add new service (e.g., "Mobile App Performance Optimization")
- Create complete 4-file listing package
- Add service execution playbook

**Where to contribute:**
- `listings/p0-priority/[category]/[service-name]/`
- `tools/generators/copy.generator.ts` (add category template)
- `playbooks/07-work-execution/service-playbooks/`

**Quality bar:**
- Follow 4-file pattern (listing.json, README.md, STRATEGY.md, QUESTIONNAIRE.md)
- Complete questionnaire (all 10 sections)
- Clear scope limits in all packages
- Service execution playbook with step-by-step workflow

### 4. Examples & Case Studies

**Examples:**
- Add new client journey example
- Document edge cases (difficult client, scope creep handled)
- Add stage-specific mini-examples

**Where to contribute:**
- `examples/[service-name]/` - Complete client journeys
- `playbooks/*/examples/` - Stage-specific examples (if needed)

**Quality bar:**
- Complete journey (all 10 stages or clear subset)
- Realistic scenarios (based on actual experience)
- Show both successes and recoveries
- Include metrics and outcomes

### 5. Code & Tools Improvements

**Examples:**
- Improve listing generator prompts
- Add new CLI commands
- Enhance schema validation
- Optimize LangChain configurations

**Where to contribute:**
- `tools/generators/` - AI-powered generation
- `tools/scripts/` - CLI automation
- `tools/schemas/` - TypeScript/Zod schemas

**Quality bar:**
- TypeScript strict mode compliance
- Follows best-practices-guide conventions
- Includes JSDoc comments
- No breaking changes to existing workflows

### 6. Templates

**Examples:**
- Add new proposal template variations
- Create SOW templates for new contexts
- Add BRD templates for specific industries

**Where to contribute:**
- `templates/proposals/` - Proposal templates
- `templates/brd/` - Business requirements
- `playbooks/06-agreement-sow/sow-templates/` - SOW templates

**Quality bar:**
- Professional formatting
- Complete sections (no [PLACEHOLDER] text in production)
- Industry-tested (used in real engagements)
- Clear instructions for customization

---

## Adding New Service Categories

### Step-by-Step Process

**1. Research Phase** (2-4 hours)
```bash
# Create competitive analysis
touch research/competitor-[category]-analysis.md
```

**Contents:**
- Analyze 3-5 competitor listings
- Document pricing benchmarks
- Identify gaps and opportunities
- Define your unique moat

**2. Service Definition** (2-4 hours)
```bash
# Create service directory
mkdir -p listings/p0-priority/[category]/[service-name]
cd listings/p0-priority/[category]/[service-name]
```

Complete the 10-section questionnaire (`QUESTIONNAIRE.md`):
1. Service Definition - Problem solved, ideal client, unique approach
2. Deliverables - What client receives, tools used, file formats
3. Process & Timeline - Step-by-step workflow, duration
4. Pricing Strategy - Value-based pricing, tier breakdown
5. Competitive Advantage - What competitors don't offer
6. Target Audience - Industries, company sizes, decision makers
7. FAQs & Objections - Common questions with responses
8. Marketing & Positioning - Value proposition, keywords
9. Delivery & Communication - How delivered, revision policy
10. Risk Management - Quality assurance, refund policy

**3. Copy Generation** (1-2 hours)

Option A: Use AI generator
```bash
npm run new
```

Option B: Manual creation
- Create `listing.json` with all required fields
- Write `README.md` with pricing table and overview
- Create `STRATEGY.md` with launch plan

**4. Service Execution Playbook** (3-6 hours)

```bash
# Create service-specific playbook
touch playbooks/07-work-execution/service-playbooks/[service-name]-playbook.md
```

**Required sections:**
- Overview (what this service delivers)
- Prerequisites (what you need before starting)
- Phase-by-phase breakdown (day-by-day or milestone-by-milestone)
- Quality checklist (how to know it's done well)
- Common pitfalls (what to avoid)
- Client communication (status updates, risk escalation)
- Delivery (final checklist)

**Example structure:**
```markdown
# [Service Name] Execution Playbook

## Overview
[What this service delivers and typical timeline]

## Prerequisites
- [ ] Client has provided [access/credentials/information]
- [ ] SOW signed and deposit collected
- [ ] Development environment set up

## Phase 1: Discovery & Analysis (Day 1)
**Duration:** 4-6 hours

**Tasks:**
1. [Specific task with expected outcome]
2. [Specific task with expected outcome]

**Deliverables:**
- [What client sees at end of Phase 1]

**Communication:**
- End-of-day email: "[Template for status update]"

## Phase 2: [Next Phase]
...

## Quality Checklist
- [ ] All acceptance criteria met (per SOW)
- [ ] Tests passing (if applicable)
- [ ] Documentation complete
- [ ] Demo prepared

## Common Pitfalls
- **Pitfall:** [What goes wrong]
  **Solution:** [How to prevent/fix it]

## Delivery
- [ ] Final QA complete
- [ ] Demo video recorded
- [ ] Client walkthrough scheduled
- [ ] Documentation delivered
```

**5. Update Category Templates** (30 min)

Add to `tools/generators/copy.generator.ts`:

```typescript
export const CATEGORY_COPY_TEMPLATES = {
  // ... existing categories
  '[your-category-name]': {
    context: `
      [Service name] helps [target audience] solve [specific problem].

      Common pain points:
      - [Pain point 1]
      - [Pain point 2]
      - [Pain point 3]

      Key benefits:
      - [Benefit 1]
      - [Benefit 2]
      - [Benefit 3]
    `,
    commonPainPoints: [
      '[Pain point 1]',
      '[Pain point 2]',
      '[Pain point 3]'
    ],
    keyBenefits: [
      '[Benefit 1]',
      '[Benefit 2]',
      '[Benefit 3]'
    ]
  }
};
```

**6. Test the Complete Flow** (1-2 hours)

- Generate listing using `npm run new`
- Verify all 4 files are created correctly
- Check that service playbook is referenced in Stage 7
- Test with a real or simulated client scenario
- Document any issues or improvements needed

**7. Submit for Review**

Create pull request with:
- All 4 listing files
- Service execution playbook
- Competitive analysis
- Updated category templates
- Test results/validation

---

## Improving Playbooks

### What Makes a Good Playbook?

**Characteristics:**
- **Actionable** - Step-by-step instructions, not theory
- **Specific** - Real examples, not generic advice
- **Template-rich** - Copy-paste ready content
- **Realistic** - Based on actual client work
- **Complete** - Covers happy path AND edge cases

**Bad example (too generic):**
```markdown
## Handling Price Objections

When a client says your price is too high, explain the value you provide.
Show them why you're worth it.
```

**Good example (specific and actionable):**
```markdown
## Handling "This is too expensive"

**Objection:** "This is too expensive"

**Response Framework:**
1. Acknowledge: "I understand budget is important"
2. Show ROI: "This will save you $[X]/month in [specific cost]"
3. Compare alternatives: "Versus hiring full-time at $[Y]/year"
4. Offer scope reduction: "We could do [smaller scope] for $[lower price]"

**Example (Code Refactoring service):**

Client: "Your $345 quote is too high. I saw someone do it for $50."

Response:
"I understand budget is a concern, Sarah. Let's look at this from an ROI perspective:

Your team currently spends 60% of time fighting technical debt instead of
building features. That's effectively $4,000/month in wasted salary for a
2-person team.

This refactoring will reduce that by ~50%, saving approximately $2,000/month.
The $345 investment pays for itself in 5 days.

The $50 provider might clean up code cosmetically, but won't deliver the
architectural improvements that create lasting velocity gains.

If budget is tight right now, we could phase this:
- Phase 1: 5 highest-priority files for $200 (2 days)
- Phase 2: Remaining 5 files next month for $145

What works better for you?"

**Expected Outcomes:**
- 60% accept original price after ROI explanation
- 30% choose phased approach
- 10% walk away (budget truly incompatible)
```

### How to Contribute Playbook Improvements

**1. Identify the gap**
- You encountered a scenario not covered in playbooks
- Existing guidance was too vague
- You found a better way to handle a situation

**2. Document your approach**
- What was the situation?
- What did you do?
- What was the outcome?
- What would you do differently?

**3. Create a template**
- Generalize your specific case
- Make it copy-paste ready
- Include expected outcomes

**4. Add to appropriate playbook**

Example locations:
- New objection → `playbooks/05-proposal-negotiation/objection-handling.md`
- Discovery question → `playbooks/03-onboarding-call/questions-framework.md`
- Change order scenario → `playbooks/08-change-management/examples.md`

**5. Submit pull request**
- Explain the gap you're filling
- Show before/after (what was missing, what you added)
- Include real-world validation (did this work in practice?)

---

## Creating Examples

### Complete Client Journey Examples

**Purpose:** Show every stage in action with a realistic scenario

**Structure:**
```
examples/[service-name]-[client-name]/
├── README.md                   # Overview and key metrics
├── 01-listing.md               # The listing that attracted client
├── 02-lead-capture.md          # Initial contact
├── 03-onboarding-call.md       # Discovery call (transcript/outline)
├── 04-proposal.md              # Complete proposal
├── 05-negotiation.md           # Objection handling (if applicable)
├── 06-sow.md                   # Signed agreement
├── 07-execution.md             # Day-by-day or phase-by-phase work log
├── 08-change-order.md          # Scope change (if applicable)
├── 09-delivery.md              # Final handoff
└── 10-offboarding.md           # Testimonial, referrals, Phase 2
```

**Content Requirements:**

**README.md:**
- Client background (anonymized if needed)
- Service provided
- Timeline and key dates
- Financial metrics (initial project, change orders, lifetime value)
- Key success factors
- Lessons learned

**01-10 Stage Files:**
- Real or realistic content (not generic examples)
- Show both successes and challenges
- Include actual communications (anonymized)
- Demonstrate playbook usage
- Show outcomes and metrics

**Example README.md:**
```markdown
# Example: Database Performance Optimization for FinTech Startup

## Client Profile

**Industry:** Financial Technology
**Company Size:** 15 employees, Series A
**Problem:** PostgreSQL queries taking 5-15 seconds, affecting user experience
**Decision Maker:** CTO (technical, data-driven)

## Timeline

- **Dec 1:** Initial inquiry via Fiverr
- **Dec 1:** Response (32 minutes) + call scheduled
- **Dec 2:** Discovery call (47 minutes)
- **Dec 3:** Proposal sent
- **Dec 5:** Proposal accepted (Standard package)
- **Dec 8-10:** Work execution (3 days)
- **Dec 11:** Delivery and payment
- **Dec 13:** Testimonial received
- **Jan 15:** Phase 2 project signed ($895)

## Financial Metrics

**Initial Project:**
- Package: Standard ($545)
- Change order: $210 (added Redis caching)
- **Total: $755**

**Lifetime Value (2 months):**
- Testimonial value: ~$500/year
- Phase 2 project: $895
- Referral 1: $545
- **Total LTV: $2,440 (3.2x initial project)**

## Key Success Factors

1. **Sub-1-hour response** (32 minutes) built immediate trust
2. **Data-driven discovery** call asked for specific query patterns
3. **Clear scope limits** prevented "optimize the entire app" creep
4. **Proactive change order** when Redis caching became obvious win
5. **Quantified results** (5-15s queries → 200-400ms) drove testimonial

## Lessons Learned

**What Worked:**
- Asking for specific slow queries in discovery call enabled accurate scoping
- Defining scope as "optimize up to 5 queries OR 10 hours" prevented overrun
- Daily metrics updates (query performance graph) kept client excited

**What Could Improve:**
- Should have asked about Redis budget in discovery (would have included in original scope)
- Could have pushed for Premium package ($895) given clear ROI

## Playbook Usage

- **Stage 2:** Used "within 1 hour" response template
- **Stage 3:** Used database-specific question framework
- **Stage 4:** Used development proposal template
- **Stage 6:** Used development SOW template with change order clause
- **Stage 8:** Used change order template for Redis addition
- **Stage 10:** Used testimonial request template (48-hour timing)

See individual stage files for complete details.
```

### Mini-Examples (Stage-Specific)

**Purpose:** Show a specific technique or scenario within one stage

**Format:**
- Scenario description
- Approach taken
- Outcome
- Template/script used

**Example (in `playbooks/05-proposal-negotiation/objection-handling.md`):**

```markdown
### Real Example: Timeline Objection

**Scenario:**
Client: "Your proposal says 5 days. I need this in 2 days. Can you rush it?"

**Context:**
- Service: Production readiness audit
- Original timeline: 5 days for comprehensive audit
- Client's driver: Investor demo in 3 days

**Response:**
"I understand you have an investor demo coming up! Here are the options:

1. **Rush current scope (not recommended):**
   - 2-day delivery: $895 → $1,119 (25% rush fee)
   - Risk: Might miss critical issues in security audit
   - Recommendation: Don't rush security

2. **Phased approach (recommended):**
   - Phase 1 (2 days): Performance + critical security only - $500
   - Phase 2 (post-demo): Full security + compliance audit - $395
   - Total same ($895), lower risk

3. **Keep original:**
   - 5 days, $895, comprehensive audit
   - Demo shows 'audit in progress' (still impressive to investors)

I strongly recommend option 2. Rushing security audits leads to missed
vulnerabilities. For your investor demo, you want to say 'we're running
a professional security audit' not 'we rushed through one.'"

**Outcome:**
- Client chose option 2 (phased approach)
- Phase 1 delivered on time, demo went well
- Client came back for Phase 2 + referred another startup
- Total LTV: $895 + $395 + $500 (referral) = $1,790

**Template Used:**
- Objection handling framework: Offer 3 options (rush, phase, original)
- Always recommend the option that protects quality
- Show business context (why quality matters for their goals)
```

---

## Documentation Standards

### Writing Style

**Tone:**
- **Professional but approachable** - Not academic, not overly casual
- **Direct and actionable** - Tell readers what to do, not just what to know
- **Example-driven** - Show, don't just tell
- **Empathetic** - Acknowledge challenges, provide solutions

**Structure:**
- **Headings:** Clear hierarchy (H1 → H2 → H3)
- **Lists:** Bulleted for options, numbered for sequences
- **Code blocks:** Use syntax highlighting, include language
- **Tables:** For comparisons and metrics
- **Examples:** Set apart with **Example:** or **Bad/Good Example:**

### Markdown Conventions

**Headers:**
```markdown
# Document Title (H1 - only one per file)

## Major Section (H2)

### Subsection (H3)

#### Detail Level (H4 - use sparingly)
```

**Code:**
````markdown
Inline code: `variable_name`

Code block:
```typescript
const example = "with syntax highlighting";
```

Bash commands:
```bash
npm run command
```
````

**Links:**
```markdown
[Link Text](relative/path/to/file.md)
[External Link](https://example.com)
```

**Tables:**
```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data     | Data     | Data     |
```

**Emphasis:**
```markdown
**Bold for emphasis**
*Italic for subtle emphasis*
`Code for technical terms`
```

### File Naming

**Playbooks:**
- `README.md` - Overview of stage
- `kebab-case-descriptive-name.md` - Specific guides
- Example: `response-templates.md`, `objection-handling.md`

**Examples:**
- `kebab-case-service-name/` - Directory per example
- `01-10-stage-name.md` - Numbered stages
- `README.md` - Overview and metrics

**Listings:**
- `kebab-case-service-name/` - Directory per service
- `listing.json` - Machine-readable data
- `README.md` - Human overview
- `STRATEGY.md` - Launch plan
- `QUESTIONNAIRE.md` - Service definition

### Required Sections

**Playbook README.md:**
1. Overview (what this stage accomplishes)
2. Objective (specific goal)
3. Time investment (how long it takes)
4. Key activities (what you do)
5. Success criteria (how you know it worked)
6. Common pitfalls (what to avoid)
7. Resources (templates, examples, tools)

**Service Playbook:**
1. Overview
2. Prerequisites
3. Phase breakdown (step-by-step)
4. Quality checklist
5. Common pitfalls
6. Communication templates
7. Delivery checklist

**Example README:**
1. Client profile
2. Timeline
3. Financial metrics
4. Key success factors
5. Lessons learned
6. Playbook usage

---

## Code Quality Standards

### TypeScript Standards

**Follow best-practices-guide:**
- Location: `node_modules/@matthewkerns/software-development-best-practices-guide/`
- Must read before contributing code
- Naming, functions, error handling, formatting

**Type Safety:**
```typescript
// ✅ Good: Proper typing
interface GeneratorConfig {
  model: string;
  temperature: number;
  maxTokens?: number;
}

function generateCopy(config: GeneratorConfig): Promise<CopyResult> {
  // implementation
}

// ❌ Bad: Using 'any'
function generateCopy(config: any): any {
  // implementation
}
```

**Zod Schemas:**
```typescript
// ✅ Good: Schema-first with inference
import { z } from "zod";

const ListingSchema = z.object({
  title: z.string().min(15).max(80),
  price: z.number().positive(),
  // ...
});

type Listing = z.infer<typeof ListingSchema>;

// ❌ Bad: Types without validation
interface Listing {
  title: string;
  price: number;
}
```

**Error Handling:**
```typescript
// ✅ Good: Specific error handling
try {
  const result = await generateCopy(category);
  return result;
} catch (error) {
  if (error instanceof LangChainError) {
    console.error(`LangChain error: ${error.message}`);
    throw new Error(`Failed to generate copy: ${error.message}`);
  }
  throw error;
}

// ❌ Bad: Swallowing errors
try {
  const result = await generateCopy(category);
  return result;
} catch (error) {
  return null; // Silent failure
}
```

### Generator Pattern

```typescript
// ✅ Good: Pure function returning configured LLM
export async function generateCopyVariations(
  category: string,
  config: GeneratorConfig
): Promise<CopyVariation> {
  const prompt = createPromptTemplate(category);
  const structuredLLM = configureLLM(config);
  return await structuredLLM.invoke({ category, ...context });
}

// ❌ Bad: Side effects and mutations
let globalConfig: any;
export function generateCopyVariations(category: string) {
  globalConfig.category = category; // Mutates global state
  return llm.invoke(globalConfig);
}
```

### File Organization

- **Generators:** `tools/generators/` - LangChain-based generation
- **Scripts:** `tools/scripts/` - CLI automation
- **Schemas:** `tools/schemas/` - Zod validation
- **No mixing:** Keep generators separate from scripts

---

## Testing Approach

### Current State

**No automated tests yet** (contributions welcome!)

### Recommended Testing Strategy

**From best-practices-guide:**
- **Unit tests:** Generator functions, schema validation
- **Integration tests:** LangChain API calls, file operations
- **Coverage target:** ≥85% for core logic
- **Framework:** Jest or Vitest recommended

### Manual Testing Checklist

**For New Service Categories:**
- [ ] Generate listing using `npm run new`
- [ ] Verify all 4 files created correctly
- [ ] Listing.json validates against schema (`npm run typecheck`)
- [ ] Service playbook is complete and actionable
- [ ] Test with simulated client scenario

**For Playbook Changes:**
- [ ] Read through entire playbook
- [ ] Verify all links work
- [ ] Templates are copy-paste ready
- [ ] Examples are realistic and complete
- [ ] No TODO or PLACEHOLDER content

**For Code Changes:**
- [ ] TypeScript compiles without errors (`npm run typecheck`)
- [ ] No lint errors
- [ ] Follows best-practices-guide conventions
- [ ] JSDoc comments for public functions
- [ ] Manual testing with real prompts

---

## Pull Request Process

### Before Submitting

1. **Update from main**
   ```bash
   git checkout main
   git pull origin main
   git checkout your-feature-branch
   git rebase main
   ```

2. **Run quality checks**
   ```bash
   npm run typecheck  # TypeScript validation
   npm run lint       # Linting (if configured)
   ```

3. **Test manually**
   - Follow manual testing checklist above
   - Verify documentation renders correctly

4. **Write good commit messages**
   - See [commit conventions](#commit-conventions)

### Pull Request Template

**Title:** `[Type]: Brief description`

Examples:
- `docs: improve negotiation objection handling examples`
- `feat: add database optimization service category`
- `fix: correct pricing in code refactoring template`

**Description:**
```markdown
## What

Brief description of changes made

## Why

Problem this solves or gap this fills

## How

Approach taken, key decisions

## Testing

- [ ] Tested manually
- [ ] TypeScript compiles
- [ ] Documentation reads correctly
- [ ] All links work

## Checklist

- [ ] Follows documentation standards
- [ ] Follows code quality standards (if code changes)
- [ ] No breaking changes
- [ ] Updated relevant documentation
```

### Review Process

1. **Automated checks:** TypeScript, linting
2. **Maintainer review:** Quality, completeness, fit
3. **Feedback:** Requested changes if needed
4. **Approval:** Once standards met
5. **Merge:** Squash and merge to main

### After Merge

- Update your fork
- Close related issues
- Share your contribution (blog post, social media)

---

## Commit Conventions

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature (service, playbook, tool)
- `fix`: Bug fix or correction
- `docs`: Documentation only
- `refactor`: Code restructuring (no feature change)
- `test`: Adding or updating tests
- `chore`: Maintenance (dependencies, config)

### Scope (optional)

- `playbooks`: Changes to stage playbooks
- `examples`: Example additions/updates
- `generators`: AI generation tools
- `templates`: Proposal/SOW templates

### Examples

**Good:**
```
docs(playbooks): add database-specific discovery questions

Added question framework for database optimization services
to Stage 3 onboarding call playbook. Includes performance
metrics gathering and architecture discovery.
```

**Good:**
```
feat: add mobile performance optimization service

- Complete 4-file listing package
- Service execution playbook with phase breakdown
- Competitive analysis shows 3x pricing opportunity
- Tested with simulated client scenario
```

**Bad:**
```
update stuff
```

**Bad:**
```
fix

fixed the thing that was broken
```

---

## Style Guide Quick Reference

### Language

- **Use second person:** "You should..." not "One should..." or "We should..."
- **Active voice:** "Send the proposal" not "The proposal should be sent"
- **Present tense:** "Client responds" not "Client responded"
- **Contractions okay:** "Don't" instead of "Do not" for approachable tone

### Formatting

- **Lists:** Parallel structure (all items same grammatical form)
- **Headers:** Sentence case, not title case
- **Code:** Syntax highlighting with language specified
- **Bold:** For emphasis and labels
- **Italic:** For subtle emphasis (use sparingly)

### Technical Terms

- **First mention:** Explain or link to definition
- **Abbreviations:** Spell out first use, then abbreviate
- **Industry terms:** Use them, but explain if not universal

---

## Questions?

- **Documentation questions:** Open an issue with `docs` label
- **Code questions:** Open an issue with `code` label
- **General questions:** Open a discussion
- **Security issues:** Email security@[domain] (don't open public issue)

---

## Thank You!

Your contributions make this system better for every freelance developer. Whether you're fixing a typo, adding a complete service category, or sharing a hard-won lesson from a difficult client, you're helping others avoid mistakes and succeed faster.

**Welcome to the community. Let's build the best freelance operations system together.**

---

**Last Updated:** 2025-11-03
**Maintainer:** See CLAUDE.md for technical details
**License:** ISC
