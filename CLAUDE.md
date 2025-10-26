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

- All listings stored as JSON in `data/listings/`
- Status-based organization: `draft/`, `active/`, `archived/`
- Analytics in `data/analytics/`
- Research/templates in `data/research/` and `data/listings/templates/`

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
- **Zod schemas** for all data structures (`schemas/`)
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
├── data/                    # Data persistence
│   ├── listings/
│   │   ├── draft/          # Work in progress
│   │   ├── active/         # Live on Fiverr
│   │   ├── archived/       # Retired
│   │   └── templates/      # Reusable templates
│   ├── analytics/          # Performance data
│   └── research/           # Competitor analysis
├── schemas/                # Zod schemas
│   ├── listing.schema.ts
│   └── config.schema.ts
├── generators/             # LangChain generators
│   ├── copy.generator.ts
│   ├── listing.generator.ts
│   └── index.ts
├── scripts/               # CLI scripts
│   ├── create-listing.ts
│   ├── list-listings.ts
│   ├── generate-copy.ts
│   ├── generate-listings.ts
│   ├── analyze-performance.ts
│   └── show-roadmap.ts
├── output/               # Generated listings (gitignored)
└── ROADMAP.md           # Project roadmap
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

- Category-specific prompts in `generators/copy.generator.ts`
- Use template variables: `{category}`, `{tone}`, `{constraints}`
- Include context: pain points, benefits, target audience

## Common Patterns

### Service Categories

Supported categories in `generators/copy.generator.ts`:
- `auth-fix`, `docker-setup`, `database-setup`
- `clerk-convex-setup`, `convex-setup`
- `email-setup`, `deployment`, `ai-integration`
- `consulting-audit`, `consulting-ai`
- And more... (see generators/copy.generator.ts:28-147)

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
6. **Save to file** (`data/listings/draft/`)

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

1. Add category definition in `generators/copy.generator.ts`
2. Define category-specific context (pain points, benefits)
3. Test generation with `npm run generate`
4. Create reference implementation in `~/workspace/fiverr/gigs/[category]/`
5. Update README.md service categories list

### Improving Generated Copy

1. Analyze performance data (`npm run analyze`)
2. Identify low-performing listings
3. Adjust prompts in `generators/copy.generator.ts`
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
- Validate all LLM outputs against Zod schemas
- Run `npm run typecheck` before commits
- Update documentation when adding features
- Test prompts with multiple categories
- Track performance metrics in `data/analytics/`
- Follow naming conventions from best-practices-guide
- Apply DRY principles (check for existing code first)
- Use proper error handling (see best-practices ERROR_HANDLING.md)

Remember: This system generates professional Fiverr listings at scale. Quality copy = more conversions. Always test prompts and validate outputs.
