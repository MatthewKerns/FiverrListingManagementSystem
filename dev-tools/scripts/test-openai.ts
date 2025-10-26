#!/usr/bin/env tsx

/**
 * Test script to verify OpenAI connection
 */

import { createLLM, getLangChainConfig } from '../generators/config.js';
import chalk from 'chalk';

async function testOpenAI() {
  console.log(chalk.blue('\n🔍 Testing OpenAI Connection\n'));

  // Check if API key is configured
  const config = getLangChainConfig();

  if (!config.openai_api_key) {
    console.log(chalk.red('❌ Error: OPENAI_API_KEY not found in .env'));
    console.log(chalk.yellow('Please add your OpenAI API key to .env file'));
    process.exit(1);
  }

  console.log(chalk.green('✓ API key found'));
  console.log(chalk.gray(`  Model: ${config.default_model}`));
  console.log(chalk.gray(`  Temperature: ${config.default_temperature}`));
  console.log(chalk.gray(`  Max Tokens: ${config.default_max_tokens}`));

  // Test with a simple prompt
  try {
    console.log(chalk.blue('\n📡 Making test API call...\n'));

    const llm = createLLM({ temperature: 0.5, maxTokens: 100 });

    const response = await llm.invoke('Say "OpenAI connection successful!" and nothing else.');

    console.log(chalk.green('✅ Success! OpenAI is connected and working.\n'));
    console.log(chalk.gray('Response:'));
    console.log(chalk.white(response.content));
    console.log('');

  } catch (error: any) {
    console.log(chalk.red('\n❌ OpenAI connection failed!\n'));

    if (error.status === 401) {
      console.log(chalk.yellow('Authentication error: Invalid API key'));
      console.log(chalk.gray('Please check your OPENAI_API_KEY in .env'));
    } else if (error.status === 429) {
      console.log(chalk.yellow('Rate limit or quota exceeded'));
      console.log(chalk.gray('Check your usage at: https://platform.openai.com/usage'));
    } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      console.log(chalk.yellow('Network error: Cannot reach OpenAI servers'));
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

testOpenAI();
