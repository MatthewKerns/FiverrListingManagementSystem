# AI Integration Setup Guide

This guide covers setting up AI providers (OpenAI or Anthropic) for the Fiverr Listing Management System.

---

## Overview

The system uses LangChain to interface with AI models for generating listing content. It supports:
- **OpenAI** (GPT-4o-mini)
- **Anthropic** (Claude 3.5 Sonnet)
- **Auto-switching** between providers

All generators use a single abstraction layer (`createAutoLLM()`), making it trivial to switch between providers.

---

## Quick Start

### 1. Choose Your Provider

**OpenAI (Default)**
- Free tier: $5 credit (3 months)
- Paid: Pay-as-you-go
- Model: `gpt-4o-mini`
- Get key: https://platform.openai.com/api-keys

**Anthropic (Recommended)**
- Free tier: Limited credits
- Paid: Pay-as-you-go
- Model: `claude-3-5-sonnet-20241022`
- Get key: https://console.anthropic.com/settings/keys

### 2. Configure Your API Key

Add your API key to `.env`:

```bash
# For OpenAI
OPENAI_API_KEY=sk-proj-your-key-here

# For Anthropic
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Optional: Explicitly set provider (default: auto)
LLM_PROVIDER=auto
```

### 3. Test Connection

```bash
# Test OpenAI
npm run test:openai

# Test Anthropic
npm run test:anthropic
```

---

## Provider Selection

The system selects providers in this order:

1. **Code override** - Explicit provider in function call
2. **Environment variable** - `LLM_PROVIDER` in `.env`
3. **Auto-detection** - Uses Anthropic if key exists, else OpenAI

### LLM_PROVIDER Options

```bash
# Automatic selection (default)
LLM_PROVIDER=auto

# Force OpenAI
LLM_PROVIDER=openai

# Force Anthropic
LLM_PROVIDER=anthropic
```

### Auto-Selection Behavior

When `LLM_PROVIDER=auto` (default):
- ✅ If `ANTHROPIC_API_KEY` is set → Uses Claude
- ❌ If no Anthropic key → Uses OpenAI

---

## OpenAI Setup

### 1. Get API Key

1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key (starts with `sk-proj-`)

### 2. Configure

Add to `.env`:
```bash
OPENAI_API_KEY=sk-proj-your-actual-key-here
LLM_PROVIDER=openai  # Optional: force OpenAI
```

### 3. Test

```bash
npm run test:openai
```

Expected output:
```
🔍 Testing OpenAI Connection

✓ API key found
  Model: gpt-4o-mini
  Temperature: 0.7
  Max Tokens: 2000

📡 Making test API call...

✅ Success! OpenAI is connected and working.

Response:
OpenAI connection successful!
```

### 4. Troubleshooting

**Error: 401 Unauthorized**
- Invalid API key
- Check key at https://platform.openai.com/api-keys

**Error: 429 Quota Exceeded**
- Free tier expired ($5 credit, 3 months)
- Add billing: https://platform.openai.com/account/billing
- Check usage: https://platform.openai.com/usage

**Error: Network/Connection**
- Check internet connection
- Verify no firewall blocking api.openai.com

---

## Anthropic Setup

### 1. Get API Key

1. Go to https://console.anthropic.com/settings/keys
2. Create new API key
3. Copy the key (starts with `sk-ant-`)

### 2. Configure

Add to `.env`:
```bash
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
LLM_PROVIDER=anthropic  # Optional: force Anthropic
```

### 3. Test

```bash
npm run test:anthropic
```

Expected output:
```
🔍 Testing Anthropic Connection

✓ API key found
  Default model: claude-3-5-sonnet-20241022
  Temperature: 0.7
  Max Tokens: 2000

📡 Making test API call to Anthropic...

✅ Success! Anthropic is connected and working.

Response:
Anthropic connection successful!

🔄 Testing auto-selection (should use Anthropic)...

✅ Auto-selection successful!

Response:
Auto-selection works!
```

### 4. Troubleshooting

**Error: ANTHROPIC_API_KEY not found**
- Add key to `.env` file
- Ensure `.env` is in project root
- Restart your terminal/process

**Error: 401 Authentication failed**
- Invalid API key
- Verify key at https://console.anthropic.com/settings/keys

**Error: 429 Rate limit**
- Check usage: https://console.anthropic.com/settings/usage
- Upgrade plan if needed

---

## Using Both Providers

You can have both API keys configured and switch dynamically:

```bash
# .env
OPENAI_API_KEY=sk-proj-...
ANTHROPIC_API_KEY=sk-ant-...
LLM_PROVIDER=auto  # Will use Anthropic (preferred)
```

Switch providers:
```bash
# Use Anthropic
LLM_PROVIDER=anthropic npm run generate:p0

# Use OpenAI
LLM_PROVIDER=openai npm run generate:p0
```

---

## Cost Optimization

### OpenAI Pricing (GPT-4o-mini)
- Input: $0.15 / 1M tokens
- Output: $0.60 / 1M tokens
- Typical listing generation: ~$0.01-0.03

### Anthropic Pricing (Claude 3.5 Sonnet)
- Input: $3.00 / 1M tokens
- Output: $15.00 / 1M tokens
- Typical listing generation: ~$0.10-0.30

### Recommendations

**For development/testing:**
- Use OpenAI (cheaper, faster)
- Set `LLM_PROVIDER=openai`

**For production content:**
- Use Anthropic (higher quality, better reasoning)
- Set `LLM_PROVIDER=anthropic`

**Hybrid approach:**
```bash
# Use cheap model for drafts
LLM_PROVIDER=openai npm run new

# Use quality model for final P0 listings
LLM_PROVIDER=anthropic npm run generate:p0
```

---

## Advanced Configuration

### Custom Temperature

Control creativity in `.env`:
```bash
DEFAULT_TEMPERATURE=0.7  # Default (balanced)
DEFAULT_TEMPERATURE=0.3  # More focused/consistent
DEFAULT_TEMPERATURE=1.0  # More creative/varied
```

### Token Limits

Adjust max response length:
```bash
DEFAULT_MAX_TOKENS=2000  # Default
DEFAULT_MAX_TOKENS=4000  # Longer responses
```

### Model Selection

Override default models:
```bash
# OpenAI models
DEFAULT_MODEL=gpt-4o-mini        # Default (cheap)
DEFAULT_MODEL=gpt-4o             # Better quality (expensive)

# Note: Anthropic model is hardcoded to claude-3-5-sonnet-20241022
```

### Debug Mode

Enable verbose logging:
```bash
LANGCHAIN_VERBOSE=true
LANGCHAIN_DEBUG=true
```

---

## LangSmith Integration (Optional)

Track and debug LangChain calls:

```bash
LANGSMITH_API_KEY=your-langsmith-key
LANGSMITH_PROJECT=fiverr-listing-system
LANGSMITH_ENDPOINT=https://api.smith.langchain.com
```

Get LangSmith key: https://smith.langchain.com

---

## Testing Commands

```bash
# Test OpenAI connection
npm run test:openai

# Test Anthropic connection
npm run test:anthropic

# Generate listing with current provider
npm run new

# Generate P0 listings (uses auto-selected provider)
npm run generate:p0

# Force specific provider for one command
LLM_PROVIDER=anthropic npm run generate:p0
```

---

## Environment Variables Reference

```bash
# Required (at least one)
OPENAI_API_KEY=sk-proj-...
ANTHROPIC_API_KEY=sk-ant-...

# Provider Selection
LLM_PROVIDER=auto|openai|anthropic  # Default: auto

# Model Settings
DEFAULT_TEMPERATURE=0.7              # 0.0-2.0, default: 0.7
DEFAULT_MAX_TOKENS=2000              # default: 2000
DEFAULT_MODEL=gpt-4o-mini           # OpenAI model

# Debug
LANGCHAIN_VERBOSE=false              # default: false
LANGCHAIN_DEBUG=false                # default: false

# LangSmith (optional)
LANGSMITH_API_KEY=
LANGSMITH_PROJECT=fiverr-listing-system
LANGSMITH_ENDPOINT=https://api.smith.langchain.com
```

---

## Code Examples

### Using Auto-Selection

```typescript
import { createAutoLLM } from './generators/config.js';

// Uses provider from LLM_PROVIDER env var
const llm = createAutoLLM({ temperature: 0.7 });
const response = await llm.invoke('Generate a title...');
```

### Explicit Provider Override

```typescript
import { createAutoLLM } from './generators/config.js';

// Force Anthropic (ignores LLM_PROVIDER)
const claudeLLM = createAutoLLM({
  provider: 'anthropic',
  temperature: 0.8
});

// Force OpenAI (ignores LLM_PROVIDER)
const gptLLM = createAutoLLM({
  provider: 'openai',
  temperature: 0.6
});
```

### Direct Provider Access

```typescript
import { createLLM, createAnthropicLLM } from './generators/config.js';

// OpenAI directly
const openai = createLLM({ temperature: 0.7 });

// Anthropic directly
const anthropic = createAnthropicLLM({ temperature: 0.7 });
```

---

## Security Best Practices

✅ **DO:**
- Store API keys in `.env` file
- Add `.env` to `.gitignore`
- Use `.env.example` as template (without real keys)
- Rotate keys regularly
- Monitor usage for unexpected spikes

❌ **DON'T:**
- Commit API keys to git
- Share keys in public repositories
- Hard-code keys in source files
- Use production keys in development

---

## Troubleshooting

### "API key not found"
1. Check `.env` exists in project root
2. Verify key format (`sk-proj-...` or `sk-ant-...`)
3. Restart terminal/process to reload environment

### "Quota exceeded"
1. Check usage dashboard (links above)
2. Add/verify billing information
3. Consider switching providers temporarily

### "Network errors"
1. Test internet connection
2. Check firewall/proxy settings
3. Verify API endpoints are accessible

### "Invalid model"
1. Verify model name in `DEFAULT_MODEL`
2. Check provider supports the model
3. Update to supported model

---

## Support

- OpenAI Docs: https://platform.openai.com/docs
- Anthropic Docs: https://docs.anthropic.com
- LangChain Docs: https://js.langchain.com/docs
- Project Issues: https://github.com/MatthewKerns/FiverrListingManagementSystem/issues
