import { z } from 'zod';

/**
 * LangChain Configuration Schema
 * Based on patterns from Agent-OS and dataInputPipeline projects
 */
export const LangChainConfigSchema = z.object({
  // LangSmith settings (for debugging/monitoring)
  langsmith_api_key: z.string().optional(),
  langsmith_project: z.string().default('fiverr-listing-system'),
  langsmith_endpoint: z.string().url().default('https://api.smith.langchain.com'),

  // General LangChain settings
  langchain_verbose: z.boolean().default(false),
  langchain_debug: z.boolean().default(false),

  // Default model settings
  default_temperature: z.number().min(0).max(2).default(0.7),
  default_max_tokens: z.number().positive().default(2000),
  default_model: z.string().default('gpt-4o-mini'),

  // LLM Provider selection
  llm_provider: z.enum(['openai', 'anthropic', 'auto']).default('auto'),

  // OpenAI settings
  openai_api_key: z.string(),

  // Optional: Anthropic settings
  anthropic_api_key: z.string().optional()
});

/**
 * Application Configuration Schema
 */
export const AppConfigSchema = z.object({
  // Environment
  node_env: z.enum(['development', 'production', 'test']).default('development'),

  // LangChain config
  langchain: LangChainConfigSchema,

  // Analytics tracking
  analytics: z.object({
    track_impressions: z.boolean().default(true),
    track_clicks: z.boolean().default(true),
    track_orders: z.boolean().default(true)
  }),

  // Fiverr credentials (future use)
  fiverr: z.object({
    username: z.string().optional(),
    api_key: z.string().optional(),
    secret: z.string().optional()
  }).optional()
});

// Type exports
export type LangChainConfig = z.infer<typeof LangChainConfigSchema>;
export type AppConfig = z.infer<typeof AppConfigSchema>;
