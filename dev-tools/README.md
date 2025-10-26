# Development Tools

This directory contains development utilities, test scripts, and experimental code that supports the main application but is not part of the production codebase.

## Directory Structure

```
dev-tools/
├── scripts/              # Development & testing scripts
│   ├── test-openai.ts   # OpenAI provider testing
│   └── test-anthropic.ts # Anthropic provider testing
└── test-results/        # Historical test outputs and results
```

## Purpose

Following the best practices guide from `@matthewkerns/software-development-best-practices-guide`, we separate development tooling from production code to maintain a clean, maintainable project structure.

### `scripts/`

Development and testing scripts that are not part of the formal test suite:
- AI provider connection testing
- Data migration utilities
- Performance benchmarking tools
- One-off debugging scripts

### `test-results/`

Historical test outputs, coverage reports, and benchmark results for tracking performance over time.

## Usage

### Testing AI Providers

```bash
# Test OpenAI connection
npm run test:openai

# Test Anthropic connection
npm run test:anthropic
```

## Guidelines

### When to add files here:

- ✅ Ad-hoc testing scripts
- ✅ Development utilities
- ✅ Performance benchmarks
- ✅ Migration scripts
- ✅ Debugging tools

### When NOT to add files here:

- ❌ Production application code
- ❌ Formal test suite (use `__tests__/` or co-located `*.test.ts`)
- ❌ Build artifacts
- ❌ Dependencies

## Cleanup

Periodically review and remove:
- Obsolete test scripts
- Old benchmark results
- Experimental code no longer needed
- Temporary debugging files

See [best-practices-guide PROJECT_ORGANIZATION.md](../node_modules/@matthewkerns/software-development-best-practices-guide/08-project-management/PROJECT_ORGANIZATION.md) for detailed guidelines.
