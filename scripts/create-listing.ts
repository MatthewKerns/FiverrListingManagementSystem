#!/usr/bin/env tsx
import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import fs from 'fs/promises';
import path from 'path';
import { nanoid } from 'nanoid';
import {
  Listing,
  ServiceCategory,
  ServiceCategoryType,
  PackageSchema
} from '../schemas/index.js';
import { generateCopyVariations } from '../generators/copy.generator.js';
import { generateImagePrompts } from '../generators/image.generator.js';

const program = new Command();

program
  .name('create-listing')
  .description('Create a new Fiverr listing with AI-generated copy and images')
  .option('-c, --category <category>', 'Service category')
  .option('-i, --interactive', 'Interactive mode (default)', true)
  .action(async (options) => {
    console.log(chalk.blue.bold('\n🚀 Fiverr Listing Generator\n'));

    try {
      // Step 1: Get basic info
      const basicInfo = await getBasicInfo(options.category);

      // Step 2: Generate copy variations
      console.log(chalk.yellow('\n📝 Generating copy variations with LangChain...\n'));
      const copyVariations = await generateCopyVariations({
        category: basicInfo.category,
        notes: basicInfo.notes
      });

      // Step 3: Let user select or customize
      const selectedCopy = await selectCopyVariation(copyVariations);

      // Step 4: Generate image prompts
      console.log(chalk.yellow('\n🎨 Generating image prompts...\n'));
      const imagePrompts = await generateImagePrompts(
        basicInfo.category,
        selectedCopy.title
      );

      // Step 5: Define packages
      console.log(chalk.yellow('\n💰 Define pricing packages...\n'));
      const packages = await definePackages(basicInfo.category);

      // Step 6: Create listing object
      const listing: Listing = {
        id: `listing-${nanoid(10)}`,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: 'draft',
        version: 1,
        category: basicInfo.category,
        tags: basicInfo.tags,
        keywords: selectedCopy.search_tags,
        title: selectedCopy.title,
        description: selectedCopy.description,
        search_tags: selectedCopy.search_tags,
        faqs: [],
        requirements: basicInfo.requirements,
        packages,
        assets: {
          hero_image: {
            type: 'image',
            prompt: imagePrompts.hero
          },
          thumbnail: {
            type: 'image',
            prompt: imagePrompts.thumbnail
          },
          gallery: imagePrompts.gallery.map(prompt => ({
            type: 'image' as const,
            prompt
          }))
        },
        notes: basicInfo.notes,
        reference_implementations: basicInfo.referenceImplementations
      };

      // Step 7: Save listing
      const filename = `${listing.id}.json`;
      const filepath = path.join(process.cwd(), 'data', 'listings', 'draft', filename);

      await fs.writeFile(
        filepath,
        JSON.stringify(listing, null, 2)
      );

      // Step 8: Show summary
      console.log(chalk.green.bold('\n✅ Listing created successfully!\n'));
      console.log(chalk.cyan(`ID: ${listing.id}`));
      console.log(chalk.cyan(`Category: ${listing.category}`));
      console.log(chalk.cyan(`Title: ${listing.title}`));
      console.log(chalk.cyan(`File: ${filepath}\n`));

      console.log(chalk.yellow('📊 Copy Variations Generated:'));
      copyVariations.forEach((variation, i) => {
        const isSelected = variation.title === selectedCopy.title;
        const prefix = isSelected ? chalk.green('✓') : ' ';
        console.log(`${prefix} ${i + 1}. [${variation.tone}/${variation.emphasis}] ${variation.title}`);
      });

      console.log(chalk.magenta('\n🎨 Image Prompts:'));
      console.log('Hero:', imagePrompts.hero.substring(0, 100) + '...');
      console.log('Thumbnail:', imagePrompts.thumbnail.substring(0, 100) + '...');

      console.log(chalk.blue('\n💡 Next Steps:'));
      console.log('1. Review the listing in:', filepath);
      console.log('2. Generate images using the prompts');
      console.log('3. Add FAQs and refine requirements');
      console.log('4. Move to active when ready: npm run publish', listing.id);

    } catch (error) {
      console.error(chalk.red('\n❌ Error creating listing:'), error);
      process.exit(1);
    }
  });

/**
 * Get basic listing information from user
 */
async function getBasicInfo(categoryOption?: string): Promise<{
  category: ServiceCategoryType;
  tags: string[];
  notes: string;
  requirements: string[];
  referenceImplementations?: string[];
}> {
  const categories = ServiceCategory.options;

  const answers = await inquirer.prompt([
    {
      type: 'list',
      name: 'category',
      message: 'Select service category:',
      choices: categories,
      default: categoryOption,
      when: !categoryOption
    },
    {
      type: 'input',
      name: 'tags',
      message: 'Enter internal tags (comma-separated, max 5):',
      default: 'new',
      filter: (input: string) => input.split(',').map(t => t.trim()).slice(0, 5)
    },
    {
      type: 'input',
      name: 'notes',
      message: 'Enter internal notes:',
      default: ''
    },
    {
      type: 'input',
      name: 'requirements',
      message: 'Enter buyer requirements/questions (comma-separated):',
      default: 'Project description, Current tech stack, Timeline expectations',
      filter: (input: string) => input.split(',').map(r => r.trim())
    },
    {
      type: 'confirm',
      name: 'hasReference',
      message: 'Do you have reference implementations in workspace?',
      default: true
    },
    {
      type: 'input',
      name: 'referenceImplementations',
      message: 'Enter paths to reference implementations (comma-separated):',
      when: (answers: any) => answers.hasReference,
      filter: (input: string) => input.split(',').map(p => p.trim())
    }
  ]);

  return {
    category: (categoryOption || answers.category) as ServiceCategoryType,
    tags: answers.tags,
    notes: answers.notes,
    requirements: answers.requirements,
    referenceImplementations: answers.referenceImplementations
  };
}

/**
 * Let user select from generated copy variations
 */
async function selectCopyVariation(variations: Awaited<ReturnType<typeof generateCopyVariations>>) {
  console.log(chalk.yellow('\n📋 Review Generated Copy Variations:\n'));

  variations.forEach((variation, i) => {
    console.log(chalk.cyan(`\n--- Variation ${i + 1}: ${variation.tone} / ${variation.emphasis} ---`));
    console.log(chalk.white('Title:'), variation.title);
    console.log(chalk.white('Description:'), variation.description.substring(0, 200) + '...');
    console.log(chalk.gray('Reasoning:'), variation.reasoning);
  });

  const { selectedIndex, customize } = await inquirer.prompt([
    {
      type: 'list',
      name: 'selectedIndex',
      message: 'Select a variation:',
      choices: variations.map((v, i) => ({
        name: `${i + 1}. [${v.tone}/${v.emphasis}] ${v.title}`,
        value: i
      }))
    },
    {
      type: 'confirm',
      name: 'customize',
      message: 'Do you want to customize the selected variation?',
      default: false
    }
  ]);

  let selected = variations[selectedIndex];

  if (customize) {
    const customized = await inquirer.prompt([
      {
        type: 'input',
        name: 'title',
        message: 'Title (15-80 chars):',
        default: selected.title,
        validate: (input: string) => {
          if (input.length < 15 || input.length > 80) {
            return 'Title must be 15-80 characters';
          }
          return true;
        }
      },
      {
        type: 'editor',
        name: 'description',
        message: 'Description (100-1200 chars):',
        default: selected.description
      }
    ]);

    selected = { ...selected, ...customized };
  }

  return selected;
}

/**
 * Define pricing packages
 */
async function definePackages(category: ServiceCategoryType) {
  console.log(chalk.cyan('Let\'s define your three pricing tiers...\n'));

  // Suggested pricing based on category
  const pricingSuggestions = {
    'auth-fix': { basic: 125, standard: 295, premium: 595 },
    'docker-setup': { basic: 125, standard: 245, premium: 495 },
    'database-setup': { basic: 195, standard: 395, premium: 795 },
    'clerk-convex-setup': { basic: 195, standard: 395, premium: 695 },
    'convex-setup': { basic: 195, standard: 345, premium: 595 },
    'email-setup': { basic: 95, standard: 195, premium: 395 },
    'deployment': { basic: 145, standard: 295, premium: 595 },
    'ai-integration': { basic: 295, standard: 595, premium: 1195 },
    'consulting-audit': { basic: 295, standard: 595, premium: 1195 },
    'consulting-ai': { basic: 395, standard: 795, premium: 1595 },
    'resend-email-setup': { basic: 95, standard: 195, premium: 345 },
    'aws-service-setup': { basic: 245, standard: 495, premium: 995 },
    'ci-cd-pipeline': { basic: 195, standard: 395, premium: 795 },
    'stripe-integration': { basic: 145, standard: 295, premium: 595 },
    'webhook-debugging': { basic: 95, standard: 195, premium: 395 },
    'database-migration': { basic: 245, standard: 495, premium: 995 },
    'api-rate-limiting': { basic: 125, standard: 245, premium: 495 },
    'code-refactoring': { basic: 145, standard: 345, premium: 695 }
    // 'redis-caching' - P1: Not immediate priority
  };

  const suggested = pricingSuggestions[category];

  const { useDefaults } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'useDefaults',
      message: `Use suggested pricing? Basic: $${suggested.basic}, Standard: $${suggested.standard}, Premium: $${suggested.premium}`,
      default: true
    }
  ]);

  if (useDefaults) {
    return {
      basic: PackageSchema.parse({
        name: 'Basic',
        description: 'Essential setup',
        price: suggested.basic,
        delivery_days: 2,
        revisions: 1,
        features: ['Core implementation', 'Basic documentation', 'Testing']
      }),
      standard: PackageSchema.parse({
        name: 'Standard',
        description: 'Complete solution',
        price: suggested.standard,
        delivery_days: 3,
        revisions: 2,
        features: ['Full implementation', 'Detailed documentation', 'Testing', 'Deployment support']
      }),
      premium: PackageSchema.parse({
        name: 'Premium',
        description: 'Enterprise-ready',
        price: suggested.premium,
        delivery_days: 5,
        revisions: 3,
        features: ['Production-ready setup', 'Comprehensive docs', 'Testing & CI/CD', 'Monitoring', 'Ongoing support']
      })
    };
  }

  // Custom pricing
  const packages = await inquirer.prompt([
    // Basic package
    { type: 'number', name: 'basicPrice', message: 'Basic price ($):', default: suggested.basic },
    { type: 'number', name: 'basicDays', message: 'Basic delivery days:', default: 2 },
    { type: 'number', name: 'basicRevisions', message: 'Basic revisions:', default: 1 },

    // Standard package
    { type: 'number', name: 'standardPrice', message: 'Standard price ($):', default: suggested.standard },
    { type: 'number', name: 'standardDays', message: 'Standard delivery days:', default: 3 },
    { type: 'number', name: 'standardRevisions', message: 'Standard revisions:', default: 2 },

    // Premium package
    { type: 'number', name: 'premiumPrice', message: 'Premium price ($):', default: suggested.premium },
    { type: 'number', name: 'premiumDays', message: 'Premium delivery days:', default: 5 },
    { type: 'number', name: 'premiumRevisions', message: 'Premium revisions:', default: 3 }
  ]);

  return {
    basic: PackageSchema.parse({
      name: 'Basic',
      description: 'Essential setup',
      price: packages.basicPrice,
      delivery_days: packages.basicDays,
      revisions: packages.basicRevisions,
      features: ['Core implementation', 'Basic documentation', 'Testing']
    }),
    standard: PackageSchema.parse({
      name: 'Standard',
      description: 'Complete solution',
      price: packages.standardPrice,
      delivery_days: packages.standardDays,
      revisions: packages.standardRevisions,
      features: ['Full implementation', 'Detailed documentation', 'Testing', 'Deployment support']
    }),
    premium: PackageSchema.parse({
      name: 'Premium',
      description: 'Enterprise-ready',
      price: packages.premiumPrice,
      delivery_days: packages.premiumDays,
      revisions: packages.premiumRevisions,
      features: ['Production-ready setup', 'Comprehensive docs', 'Testing & CI/CD', 'Monitoring', 'Ongoing support']
    })
  };
}

program.parse();
