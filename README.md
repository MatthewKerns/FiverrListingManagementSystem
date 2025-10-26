# Fiverr Listing Management System

> Systematic approach to creating, tracking, and optimizing Fiverr listings at scale using LangChain AI

## Features

- 🤖 **AI-Powered Copy Generation** - Generate compelling gig titles and descriptions using LangChain
- 🎨 **Image Prompt Generation** - Create professional image prompts for hero images, thumbnails, and galleries
- 📊 **Performance Tracking** - Monitor impressions, clicks, orders, and revenue
- 🔄 **A/B Testing** - Test variations of titles, descriptions, and pricing
- 📝 **Interactive CLI** - Easy-to-use command-line interface for creating and managing listings
- 🗂️ **Organized Structure** - File-based system with clear organization by status

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Configure AI provider (OpenAI or Anthropic)
# See docs/AI-SETUP.md for detailed setup
# OPENAI_API_KEY=sk-proj-...
# or
# ANTHROPIC_API_KEY=sk-ant-...

# Test your AI connection
npm run test:openai
# or
npm run test:anthropic

# Create your first listing
npm run new

# List all listings
npm run list

# Show roadmap
npm run roadmap

# Analyze performance
npm run analyze
```

## Project Structure

```
fiverr-listing-system/
├── data/
│   ├── listings/
│   │   ├── active/         # Live on Fiverr
│   │   ├── draft/          # Work in progress
│   │   ├── archived/       # Retired/paused
│   │   └── templates/      # Reusable templates
│   ├── analytics/          # Performance data
│   └── research/           # Competitor analysis
│
├── schemas/                # Zod schemas
│   ├── listing.schema.ts
│   └── config.schema.ts
│
├── generators/             # LangChain-powered generators
│   ├── copy.generator.ts
│   └── image.generator.ts
│
└── scripts/               # CLI scripts
    ├── create-listing.ts
    ├── list-listings.ts
    ├── analyze-performance.ts
    └── show-roadmap.ts
```

## Usage

### Creating a Listing

```bash
npm run new
```

This will:
1. Ask you to select a service category
2. Generate 3 copy variations using LangChain (urgent, professional, friendly)
3. Let you review and select your preferred variation
4. Generate professional image prompts
5. Set up pricing packages
6. Save the listing as JSON in `data/listings/draft/`

### Listing All Listings

```bash
# List all
npm run list

# Filter by status
npm run list -- --status active

# Show detailed info
npm run list -- --detailed
```

### Analyzing Performance

```bash
npm run analyze
```

Shows:
- Overall metrics (impressions, clicks, orders, revenue)
- Top performing listings
- Performance by category
- Click-through and conversion rates

### Viewing Roadmap

```bash
npm run roadmap
```

Displays your `ROADMAP.md` with current sprint, pipeline, and performance tracking.

## Supported Service Categories

- **auth-fix** - Authentication and login issues
- **docker-setup** - Docker containerization
- **database-setup** - Database configuration and optimization
- **clerk-convex-setup** - Clerk + Convex authentication
- **convex-setup** - Convex backend setup
- **email-setup** - Transactional email configuration
- **deployment** - Production deployment
- **ai-integration** - LangChain/LLM integration
- **consulting-audit** - Code and architecture audit
- **consulting-ai** - AI strategy consulting
- **resend-email-setup** - Resend email service
- **aws-service-setup** - AWS infrastructure
- **ci-cd-pipeline** - CI/CD automation
- **stripe-integration** - Stripe payment processing
- **webhook-debugging** - Webhook troubleshooting
- **database-migration** - Database migrations
- **api-rate-limiting** - API rate limiting
- **redis-caching** - Redis caching setup

## LangChain Integration

This system uses LangChain with support for multiple AI providers:

- **Structured Output** - Generate copy variations with consistent schema
- **Prompt Templates** - Category-specific prompts for better results
- **Multi-Provider Support** - OpenAI (GPT-4o-mini) or Anthropic (Claude 3.5 Sonnet)
- **Auto-Switching** - Automatically selects best available provider
- **LangSmith Integration** - Optional debugging and monitoring

### Supported AI Providers

**OpenAI (GPT-4o-mini)**
- Lower cost (~$0.01-0.03/listing)
- Faster generation
- Good for development/testing

**Anthropic (Claude 3.5 Sonnet)**
- Higher quality output
- Better reasoning
- Recommended for production listings

### Quick Configuration

```env
# Option 1: OpenAI
OPENAI_API_KEY=sk-proj-your-key-here
LLM_PROVIDER=openai

# Option 2: Anthropic (recommended)
ANTHROPIC_API_KEY=sk-ant-your-key-here
LLM_PROVIDER=anthropic

# Option 3: Auto (uses Anthropic if available, else OpenAI)
OPENAI_API_KEY=sk-proj-...
ANTHROPIC_API_KEY=sk-ant-...
LLM_PROVIDER=auto

# Model settings (optional)
DEFAULT_TEMPERATURE=0.7
DEFAULT_MAX_TOKENS=2000

# Optional: LangSmith for debugging
LANGSMITH_API_KEY=
LANGSMITH_PROJECT=fiverr-listing-system
```

### Testing AI Connection

```bash
# Test OpenAI
npm run test:openai

# Test Anthropic
npm run test:anthropic
```

**📖 For detailed setup instructions, see [docs/AI-SETUP.md](./docs/AI-SETUP.md)**

## Internal Quick Start Guides

Quick start setup guides for each service are stored at:
```
~/workspace/fiverr/gigs/[category]/
```

These contain:
- Reference implementations
- Setup instructions
- Best practices
- Code templates

## Development

```bash
# Type checking
npm run typecheck

# Watch mode (for development)
npm run dev
```

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for:
- Current sprint goals
- Listing pipeline
- Performance tracking
- Weekly retrospectives

## Future Features

- [ ] Fiverr API integration for automated publishing
- [ ] Image generation with DALL-E
- [ ] Automated A/B testing
- [ ] Performance optimization recommendations
- [ ] Web dashboard
- [ ] Competitor analysis tools
- [ ] Automated responses to buyer requests

## License

ISC
