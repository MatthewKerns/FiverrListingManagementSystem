# Claude Code Instructions - Fiverr Listing Management System

TypeScript/Node.js project using LangChain for AI-powered Fiverr gig listing generation and management. Uses structured output, prompt templates, and file-based data persistence.

## Development Environment

```bash
# Install dependencies
npm install

# Type checking
npm run typecheck

# Development mode (watch)
npm run dev

# Run scripts
npm run new              # Create new listing
npm run list             # List all listings
npm run generate         # Generate copy variations
npm run generate:p0      # Generate P0 priority listings
npm run analyze          # Analyze performance
npm run sync             # Sync to Fiverr API (future)
npm run roadmap          # Show roadmap
```

## Best Practices Reference

**MANDATORY: Follow guidelines from the installed best-practices-guide package**

```bash
# Package installed at:
node_modules/@matthewkerns/software-development-best-practices-guide/
```

**Core Guidelines:**
- **Naming:** `node_modules/@matthewkerns/software-development-best-practices-guide/01-foundations/VARIABLE_NAMING.md`
- **Functions:** `node_modules/@matthewkerns/software-development-best-practices-guide/01-foundations/FUNCTIONS_AND_ROUTINES.md`
- **Error Handling:** `node_modules/@matthewkerns/software-development-best-practices-guide/01-foundations/ERROR_HANDLING.md`
- **Code Formatting:** `node_modules/@matthewkerns/software-development-best-practices-guide/01-foundations/CODE_FORMATTING.md`
- **Testing:** `node_modules/@matthewkerns/software-development-best-practices-guide/04-quality-through-testing/`
- **Refactoring:** `node_modules/@matthewkerns/software-development-best-practices-guide/05-refactoring-and-improvement/`

**Quick Reference Checklists:**
- Variable naming, function design, error handling, SOLID principles
- Code smells, refactoring patterns, code reviews, TDD workflow
- Location: `node_modules/@matthewkerns/software-development-best-practices-guide/99-reference/`

## Architecture Patterns

### LangChain Structured Output Pattern (MANDATORY)

All AI generation uses LangChain's structured output with Zod schemas:

```typescript
import { ChatOpenAI } from "@langchain/openai";
import { z } from "zod";

const OutputSchema = z.object({
  title: z.string(),
  description: z.string(),
  // ... schema definition
});

const llm = new ChatOpenAI({
  model: process.env.DEFAULT_MODEL || "gpt-4o-mini",
  temperature: parseFloat(process.env.DEFAULT_TEMPERATURE || "0.7"),
});

const structuredLLM = llm.withStructuredOutput(OutputSchema);
const result = await structuredLLM.invoke(prompt);
```

### File-Based Data Pattern

- All listings stored as JSON in `listings/`
- Status-based organization: `draft/`, `active/`, `archived/`
- Analytics in `analytics/`
- Research/templates in `research/` and `listings/templates/`

### Generator Pattern

Generators are pure functions that return LangChain chains:

```typescript
export async function generateCopyVariations(
  category: string,
  config: GeneratorConfig
): Promise<CopyVariation> {
  const prompt = createPromptTemplate(category);
  const structuredLLM = configureLLM(config);
  return await structuredLLM.invoke({ category, ...context });
}
```

## Development Practices

### Type Safety (MANDATORY)

- **TypeScript strict mode** enabled
- **Zod schemas** for all data structures (`tools/schemas/`)
- **Type inference** from Zod schemas: `z.infer<typeof Schema>`
- **No `any` types** - use proper typing or `unknown` with guards

### Error Handling

```typescript
// Structured error handling with context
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
```

### Code Quality Standards

- **ESM modules** (`"type": "module"` in package.json)
- **Async/await** preferred over callbacks/promises
- **Functional style** for generators and utilities
- **Comments explain WHY**, not WHAT
- **DRY compliance** - check existing code before adding new
- **Follow best-practices-guide** naming conventions

## File Organization

```
FiverrListingManagementSystem/
├── listings/               # Listing data (moved from listings/)
│   ├── draft/             # Work in progress
│   ├── active/            # Live on Fiverr
│   ├── archived/          # Retired
│   ├── p0-priority/       # P0 priority listings
│   ├── p1-priority/       # P1 priority listings
│   └── templates/         # Reusable templates
├── analytics/             # Performance data (moved from analytics/)
├── research/              # Competitor analysis (moved from research/)
├── playbooks/             # Stage-by-stage client engagement guides
│   ├── 01-lead-generation/
│   ├── 02-lead-capture/
│   ├── 03-onboarding-call/
│   ├── 04-proposal-creation/
│   ├── 05-proposal-negotiation/
│   ├── 06-agreement-sow/
│   ├── 07-work-execution/
│   ├── 08-change-management/
│   ├── 09-phased-delivery/
│   └── 10-offboarding/
├── examples/              # Complete client engagement examples
│   └── vibe-code-cleanup/ # Running example through all 10 stages
├── tools/                 # Development tools (moved from root)
│   ├── generators/        # LangChain generators
│   │   ├── copy.generator.ts
│   │   ├── listing.generator.ts
│   │   └── index.ts
│   ├── scripts/          # CLI scripts
│   │   ├── create-listing.ts
│   │   ├── list-listings.ts
│   │   ├── generate-copy.ts
│   │   ├── generate-listings.ts
│   │   ├── analyze-performance.ts
│   │   └── show-roadmap.ts
│   └── schemas/          # Zod schemas
│       ├── listing.schema.ts
│       └── config.schema.ts
├── templates/            # Proposal and communication templates
├── output/              # Generated listings (gitignored)
└── ROADMAP.md          # Project roadmap
```

## LangChain Configuration

### Environment Variables

```env
# Required
OPENAI_API_KEY=sk-...

# Optional - Model Configuration
DEFAULT_MODEL=gpt-4o-mini
DEFAULT_TEMPERATURE=0.7
DEFAULT_MAX_TOKENS=2000

# Optional - LangSmith Debugging
LANGSMITH_API_KEY=
LANGSMITH_PROJECT=fiverr-listing-system
LANGSMITH_TRACING=true
```

### Model Selection

- **Default:** `gpt-4o-mini` (cost-effective, fast)
- **High-quality:** `gpt-4o` (better copy, higher cost)
- **Configure via:** Environment variables or generator config

### Prompt Templates

- Category-specific prompts in `tools/generators/copy.generator.ts`
- Use template variables: `{category}`, `{tone}`, `{constraints}`
- Include context: pain points, benefits, target audience

## Common Patterns

### Service Categories

Supported categories in `tools/generators/copy.generator.ts`:
- `auth-fix`, `docker-setup`, `database-setup`
- `clerk-convex-setup`, `convex-setup`
- `email-setup`, `deployment`, `ai-integration`
- `consulting-audit`, `consulting-ai`
- And more... (see tools/generators/copy.generator.ts:28-147)

### Copy Generation

```typescript
// Generate 3 tone variations (urgent, professional, friendly)
const variations = await generateCopyVariations(category, config);

// Each variation includes:
// - urgentTitle, professionalTitle, friendlyTitle
// - keyBenefits (array)
// - commonPainPoints (array)
```

### Listing Creation Flow

1. **Category selection** (interactive CLI)
2. **Copy generation** (3 variations via LangChain)
3. **User selection** (review and choose preferred)
4. **Image prompts** (hero, thumbnails, gallery)
5. **Pricing setup** (basic, standard, premium)
6. **Save to file** (`listings/draft/`)

## Testing Strategy

**Current State:** No automated tests yet

**Recommended Approach (from best-practices-guide):**
- **Unit tests:** Generator functions, schema validation
- **Integration tests:** LangChain API calls, file operations
- **Coverage target:** ≥85% for core logic
- **Test location:** `__tests__/` or `*.test.ts` co-located
- **Framework:** Jest or Vitest recommended

**Reference:** `node_modules/@matthewkerns/software-development-best-practices-guide/04-quality-through-testing/`

## Quick Commands

```bash
# Create new listing interactively
npm run new

# Generate P0 priority listings (batch mode)
npm run generate:p0

# Type check entire codebase
npm run typecheck

# List active listings
npm run list -- --status active

# Show roadmap with sprint goals
npm run roadmap
```

## AI Integration Best Practices

### Structured Output (MANDATORY)

- **Always use Zod schemas** for LLM outputs
- **Validate responses** before using
- **Handle parsing errors** gracefully

### Prompt Engineering

- **Be specific** about output format and constraints
- **Provide examples** in system messages when needed
- **Include context** about target audience and goals
- **Test prompts** with different categories

### Cost Optimization

- **Use gpt-4o-mini** for drafts and iterations
- **Reserve gpt-4o** for final production copy
- **Cache frequently used** category templates
- **Monitor token usage** via LangSmith (optional)

## Development Workflow

### Adding New Service Category

1. Add category definition in `tools/generators/copy.generator.ts`
2. Define category-specific context (pain points, benefits)
3. Test generation with `npm run generate`
4. Create reference implementation in `~/workspace/fiverr/gigs/[category]/`
5. Update README.md service categories list

### Improving Generated Copy

1. Analyze performance data (`npm run analyze`)
2. Identify low-performing listings
3. Adjust prompts in `tools/generators/copy.generator.ts`
4. A/B test new variations
5. Document findings in `ROADMAP.md`

## Future Features (Roadmap)

- [ ] Fiverr API integration for automated publishing
- [ ] Image generation with DALL-E
- [ ] Automated A/B testing framework
- [ ] Performance optimization recommendations
- [ ] Web dashboard for listing management
- [ ] Competitor analysis tools
- [ ] Automated responses to buyer requests

## Key References

- **Best Practices:** `node_modules/@matthewkerns/software-development-best-practices-guide/`
- **LangChain Docs:** https://js.langchain.com/docs/
- **Zod Docs:** https://zod.dev/
- **Project Roadmap:** `ROADMAP.md`

## Creating New Listings: Standard Pattern (MANDATORY)

### Directory Structure

Each listing MUST have its own directory under `listings/p0-priority/[category]/[service-name]/` or `listings/draft/[service-name]/` with **4 required files**:

```
listings/p0-priority/[category]/[service-name]/
├── listing.json          # Complete Fiverr listing data (ready for API)
├── README.md             # Human-readable overview
├── STRATEGY.md           # Launch strategy & success metrics
└── QUESTIONNAIRE.md      # Detailed service questionnaire responses
```

**Example:** `listings/p0-priority/development/code-refactoring-vibe-cleanup/`

### File Requirements

#### 1. listing.json (Complete Listing Data)

**Required fields:**
- `id`, `created_at`, `updated_at`, `status`, `version`
- `category`, `tags`, `keywords`, `title`, `description`
- `search_tags` (max 5)
- `faqs` (minimum 3 questions addressing specific objections)
- `requirements` (what you need from client)
- `packages` (basic, standard, premium with clear scope limits)
- `assets` (hero_image, thumbnail, gallery with detailed prompts)
- `notes` (competitive analysis, P0/P1 priority, launch strategy)
- `reference_implementations` (links to methodology/examples)

**Scope Limits (MANDATORY in packages):**
- Define clear boundaries: file count, LOC, or specific deliverables
- Example: "Up to 3 files or 500 lines", "Up to 10 files or 2000 LOC"
- Prevents scope creep

#### 2. README.md (Human-Readable Overview)

**Required sections:**
- Header: Status, category, created date
- Title and full description (formatted markdown)
- Pricing table comparing all 3 packages
- Search tags list
- FAQs (expanded from listing.json)
- Image prompts (for generation reference)
- Competitive advantage summary
- Next steps checklist
- Files reference
- Links to STRATEGY.md, QUESTIONNAIRE.md, competitive analysis

#### 3. STRATEGY.md (Launch Plan)

**Required sections:**
- **P0/P1 Priority Rationale:** Why this listing, why now
- **Competitive Positioning:** Table comparing you vs competitors
- **Pricing Justification:** Why premium/standard pricing works
- **Target Clients:** Industries, company sizes, decision makers
- **Launch Checklist:** Pre-launch, launch, post-launch tasks
- **Success Metrics:** Week 1-2 targets, Month 1 goals
- **Risk Mitigation:** Price resistance, scope creep, expectations
- **Content Calendar:** Week-by-week promotion plan
- **Next Actions:** Timeline with specific dates

#### 4. QUESTIONNAIRE.md (Service Planning)

**Required 10 sections:**
1. **Service Definition:** Problem solved, ideal client, unique approach
2. **Deliverables:** What client receives, tools used, file formats
3. **Process & Timeline:** Step-by-step workflow, duration, client info needed
4. **Pricing Strategy:** Why these prices, tier breakdown, competitor comparison
5. **Competitive Advantage:** What competitors don't offer, why choose you, past results
6. **Target Audience:** Industries, company sizes, technical skills required
7. **FAQs & Objections:** Common questions, objections with responses, scope creep handling
8. **Marketing & Positioning:** Value proposition, keywords, imagery/style
9. **Delivery & Communication:** How delivered, frequency, revision policy
10. **Risk Management:** What could go wrong, quality assurance, refund policy

### Creation Methods

**Method 1: Dedicated Generator Script (Recommended)**
```bash
# Create custom generator for specific service
npx tsx tools/scripts/generate-[service-name].ts
```

**Method 2: Interactive CLI**
```bash
npm run new
# System creates all 4 files automatically after prompts
```

**Method 3: Manual (When AI quota exceeded)**
```bash
mkdir -p listings/draft/[service-name]
# Create each file following templates above
# Reference: listings/p0-priority/development/code-refactoring-vibe-cleanup/
```

### Quality Checklist (Before Marking "Complete")

**listing.json:**
- [ ] All required fields present and valid
- [ ] Pricing follows suggested ranges from `tools/scripts/create-listing.ts`
- [ ] 3+ FAQs addressing specific client objections
- [ ] Clear scope limits in all packages (file count, LOC, or deliverables)
- [ ] Image prompts detailed enough for DALL-E/Midjourney
- [ ] Notes include competitive analysis reference

**README.md:**
- [ ] Pricing table comparing all 3 tiers
- [ ] Competitive advantage section explains moat
- [ ] Next steps checklist for launch
- [ ] Links to STRATEGY.md and QUESTIONNAIRE.md

**STRATEGY.md:**
- [ ] Launch timeline specified (7-14 days typical)
- [ ] Success metrics defined (impressions, CTR, orders, revenue)
- [ ] Risk mitigation strategies documented
- [ ] Content calendar or promotion plan included

**QUESTIONNAIRE.md:**
- [ ] All 10 sections completed comprehensively
- [ ] Pricing justification includes competitor comparison table
- [ ] Target audience clearly defined with specifics
- [ ] Common objections addressed with prepared responses
- [ ] Risk management includes specific refund policy

### Example: Code Refactoring Listing

**Reference Implementation:**
- Location: `listings/p0-priority/development/code-refactoring-vibe-cleanup/`
- Competitive Analysis: `research/competitor-code-refactoring-analysis.md`
- Unique Moat: Best-practices repository integration
- Pricing Strategy: Premium ($145/$345/$695) vs competitor ($25/$55/$120)
- Key Differentiator: Public methodology (transparency = trust)

**Study this example** before creating new listings. It demonstrates:
- Complete 4-file structure
- Comprehensive questionnaire (15.5 KB)
- Detailed competitive positioning
- Clear scope limits preventing creep
- Premium pricing justification

## Never Do

- Store API keys in code (use .env)
- Commit generated output files (`output/` is gitignored)
- Use `any` types (prefer proper typing)
- Ignore type errors (fix them, don't suppress)
- Skip schema validation for LLM outputs
- Add features without updating ROADMAP.md
- **Violate best-practices-guide** principles (check guide first)

## Always Do

- **Read best-practices-guide** before implementing features
- **Follow 4-file listing pattern** when creating new services (listing.json, README.md, STRATEGY.md, QUESTIONNAIRE.md)
- Validate all LLM outputs against Zod schemas
- Run `npm run typecheck` before commits
- Update documentation when adding features
- Test prompts with multiple categories
- Track performance metrics in `analytics/`
- Follow naming conventions from best-practices-guide
- Apply DRY principles (check for existing code first)
- Use proper error handling (see best-practices ERROR_HANDLING.md)
- **Define clear scope limits** in all package tiers (prevent scope creep)
- **Include competitive analysis** when creating new listings (see research/)
- **Reference best-practices repository** in listings where applicable (transparency = trust)

Remember: This system generates professional Fiverr listings at scale. Quality copy = more conversions. Always test prompts and validate outputs.

**New Listing Checklist:**
1. Create dedicated directory: `listings/p0-priority/[category]/[service-name]/` or `listings/draft/[service-name]/`
2. Generate all 4 required files (listing.json, README.md, STRATEGY.md, QUESTIONNAIRE.md)
3. Complete quality checklist for each file
4. Reference competitor analysis if available
5. Define clear scope limits in all packages
6. Set launch timeline and success metrics
