import { ChatOpenAI } from '@langchain/openai';
import { ChatAnthropic } from '@langchain/anthropic';
import { config } from 'dotenv';
import { LangChainConfig } from '../schemas/index.js';

// Load environment variables
config();

/**
 * Get LangChain configuration from environment
 */
export function getLangChainConfig(): LangChainConfig {
  const llmProvider = process.env.LLM_PROVIDER as 'openai' | 'anthropic' | 'auto' | undefined;

  return {
    openai_api_key: process.env.OPENAI_API_KEY || '',
    anthropic_api_key: process.env.ANTHROPIC_API_KEY,
    langsmith_api_key: process.env.LANGSMITH_API_KEY,
    langsmith_project: process.env.LANGSMITH_PROJECT || 'fiverr-listing-system',
    langsmith_endpoint: process.env.LANGSMITH_ENDPOINT || 'https://api.smith.langchain.com',
    langchain_verbose: process.env.LANGCHAIN_VERBOSE === 'true',
    langchain_debug: process.env.LANGCHAIN_DEBUG === 'true',
    default_temperature: parseFloat(process.env.DEFAULT_TEMPERATURE || '0.7'),
    default_max_tokens: parseInt(process.env.DEFAULT_MAX_TOKENS || '2000'),
    default_model: process.env.DEFAULT_MODEL || 'gpt-4o-mini',
    llm_provider: llmProvider || 'auto'
  };
}

/**
 * Create a ChatOpenAI instance with project defaults
 */
export function createLLM(options?: {
  temperature?: number;
  maxTokens?: number;
  model?: string;
}): ChatOpenAI {
  const config = getLangChainConfig();

  return new ChatOpenAI({
    openAIApiKey: config.openai_api_key,
    modelName: options?.model || config.default_model,
    temperature: options?.temperature ?? config.default_temperature,
    maxTokens: options?.maxTokens || config.default_max_tokens,
    verbose: config.langchain_verbose
  });
}

/**
 * Create a ChatAnthropic instance with project defaults
 */
export function createAnthropicLLM(options?: {
  temperature?: number;
  maxTokens?: number;
  model?: string;
}): ChatAnthropic {
  const config = getLangChainConfig();

  return new ChatAnthropic({
    anthropicApiKey: config.anthropic_api_key,
    modelName: options?.model || 'claude-3-5-sonnet-20241022',
    temperature: options?.temperature ?? config.default_temperature,
    maxTokens: options?.maxTokens || config.default_max_tokens,
    verbose: config.langchain_verbose
  });
}

/**
 * Create an LLM instance with automatic provider selection
 * Provider selection order:
 * 1. options.provider (explicit override)
 * 2. LLM_PROVIDER environment variable
 * 3. Auto: Anthropic if configured, else OpenAI
 */
export function createAutoLLM(options?: {
  temperature?: number;
  maxTokens?: number;
  model?: string;
  provider?: 'openai' | 'anthropic' | 'auto';
}): ChatOpenAI | ChatAnthropic {
  const config = getLangChainConfig();
  const provider = options?.provider || config.llm_provider;

  // Explicit provider selection
  if (provider === 'anthropic') {
    return createAnthropicLLM(options);
  }
  if (provider === 'openai') {
    return createLLM(options);
  }

  // Auto selection: prefer Anthropic if configured
  if (config.anthropic_api_key) {
    return createAnthropicLLM(options);
  }

  return createLLM(options);
}
