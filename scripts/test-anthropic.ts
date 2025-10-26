#!/usr/bin/env tsx

/**
 * Test script to verify Anthropic connection
 */

import { createAnthropicLLM, createAutoLLM, getLangChainConfig } from '../generators/config.js';
import chalk from 'chalk';

async function testAnthropic() {
  console.log(chalk.blue('\n🔍 Testing Anthropic Connection\n'));

  // Check if API key is configured
  const config = getLangChainConfig();

  if (!config.anthropic_api_key) {
    console.log(chalk.red('❌ Error: ANTHROPIC_API_KEY not found in .env'));
    console.log(chalk.yellow('\nPlease add your Anthropic API key to .env file:'));
    console.log(chalk.gray('ANTHROPIC_API_KEY=sk-ant-your-key-here'));
    console.log(chalk.gray('\nGet your API key at: https://console.anthropic.com/settings/keys'));
    process.exit(1);
  }

  console.log(chalk.green('✓ API key found'));
  console.log(chalk.gray(`  Default model: claude-3-5-sonnet-20241022`));
  console.log(chalk.gray(`  Temperature: ${config.default_temperature}`));
  console.log(chalk.gray(`  Max Tokens: ${config.default_max_tokens}`));

  // Test with a simple prompt
  try {
    console.log(chalk.blue('\n📡 Making test API call to Anthropic...\n'));

    const llm = createAnthropicLLM({ temperature: 0.5, maxTokens: 100 });

    const response = await llm.invoke('Say "Anthropic connection successful!" and nothing else.');

    console.log(chalk.green('✅ Success! Anthropic is connected and working.\n'));
    console.log(chalk.gray('Response:'));
    console.log(chalk.white(response.content));
    console.log('');

    // Test auto selection
    console.log(chalk.blue('🔄 Testing auto-selection (should use Anthropic)...\n'));
    const autoLLM = createAutoLLM();
    const autoResponse = await autoLLM.invoke('Say "Auto-selection works!" briefly.');
    console.log(chalk.green('✅ Auto-selection successful!\n'));
    console.log(chalk.gray('Response:'));
    console.log(chalk.white(autoResponse.content));
    console.log('');

  } catch (error: any) {
    console.log(chalk.red('\n❌ Anthropic connection failed!\n'));

    if (error.status === 401) {
      console.log(chalk.yellow('Authentication error: Invalid API key'));
      console.log(chalk.gray('Please check your ANTHROPIC_API_KEY in .env'));
      console.log(chalk.gray('Get a key at: https://console.anthropic.com/settings/keys'));
    } else if (error.status === 429) {
      console.log(chalk.yellow('Rate limit exceeded'));
      console.log(chalk.gray('Check your usage at: https://console.anthropic.com/settings/usage'));
    } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      console.log(chalk.yellow('Network error: Cannot reach Anthropic servers'));
      console.log(chalk.gray('Check your internet connection'));
    } else {
      console.log(chalk.yellow(`Error: ${error.message}`));
      if (error.status) {
        console.log(chalk.gray(`Status code: ${error.status}`));
      }
    }

    console.log(chalk.gray('\nFull error details:'));
    console.error(error);
    process.exit(1);
  }
}

testAnthropic();
