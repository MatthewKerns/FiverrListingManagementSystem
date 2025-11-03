#!/usr/bin/env tsx
import { Command } from 'commander';
import chalk from 'chalk';
import fs from 'fs/promises';
import path from 'path';
import { Listing, ListingStatusType } from '../schemas/index.js';

const program = new Command();

program
  .name('list-listings')
  .description('List all Fiverr listings')
  .option('-s, --status <status>', 'Filter by status (draft, active, paused, archived)')
  .option('-c, --category <category>', 'Filter by category')
  .option('--detailed', 'Show detailed information')
  .action(async (options) => {
    try {
      const listings = await loadAllListings();

      // Apply filters
      let filtered = listings;
      if (options.status) {
        filtered = filtered.filter(l => l.status === options.status);
      }
      if (options.category) {
        filtered = filtered.filter(l => l.category === options.category);
      }

      // Display
      console.log(chalk.blue.bold(`\n📋 Fiverr Listings (${filtered.length} found)\n`));

      if (filtered.length === 0) {
        console.log(chalk.yellow('No listings found matching criteria.\n'));
        return;
      }

      // Group by status
      const grouped = filtered.reduce((acc, listing) => {
        if (!acc[listing.status]) {
          acc[listing.status] = [];
        }
        acc[listing.status].push(listing);
        return acc;
      }, {} as Record<ListingStatusType, Listing[]>);

      // Display by status
      for (const [status, items] of Object.entries(grouped)) {
        const statusColor = getStatusColor(status as ListingStatusType);
        console.log(statusColor(`\n${status.toUpperCase()} (${items.length}):`));

        items.forEach(listing => {
          if (options.detailed) {
            displayDetailedListing(listing);
          } else {
            displayCompactListing(listing);
          }
        });
      }

      // Summary
      console.log(chalk.cyan('\n📊 Summary:'));
      console.log(`Total listings: ${filtered.length}`);
      console.log(`Draft: ${grouped.draft?.length || 0}`);
      console.log(`Active: ${grouped.active?.length || 0}`);
      console.log(`Paused: ${grouped.paused?.length || 0}`);
      console.log(`Archived: ${grouped.archived?.length || 0}\n`);

    } catch (error) {
      console.error(chalk.red('Error listing listings:'), error);
      process.exit(1);
    }
  });

/**
 * Load all listings from all status directories
 */
async function loadAllListings(): Promise<Listing[]> {
  const listings: Listing[] = [];
  const statusDirs = ['draft', 'active', 'paused', 'archived'];

  for (const status of statusDirs) {
    const dir = path.join(process.cwd(), 'data', 'listings', status);

    try {
      const files = await fs.readdir(dir);
      const jsonFiles = files.filter(f => f.endsWith('.json'));

      for (const file of jsonFiles) {
        const content = await fs.readFile(path.join(dir, file), 'utf-8');
        const listing = JSON.parse(content) as Listing;
        listings.push(listing);
      }
    } catch (error) {
      // Directory might not exist yet
      continue;
    }
  }

  return listings;
}

/**
 * Display listing in compact format
 */
function displayCompactListing(listing: Listing) {
  const statusIcon = getStatusIcon(listing.status);
  console.log(
    `${statusIcon} ${chalk.white(listing.title)} ${chalk.gray(`(${listing.category})`)}`
  );
  console.log(
    `   ${chalk.gray('ID:')} ${listing.id} ${chalk.gray('|')} ` +
    `${chalk.gray('Price:')} $${listing.packages.basic.price}-$${listing.packages.premium.price}`
  );

  if (listing.analytics) {
    console.log(
      `   ${chalk.gray('Stats:')} ${listing.analytics.impressions} views, ` +
      `${listing.analytics.clicks} clicks, ${listing.analytics.orders} orders`
    );
  }
}

/**
 * Display listing in detailed format
 */
function displayDetailedListing(listing: Listing) {
  console.log(chalk.white.bold(`\n  ${listing.title}`));
  console.log(chalk.gray(`  ID: ${listing.id}`));
  console.log(chalk.gray(`  Category: ${listing.category}`));
  console.log(chalk.gray(`  Created: ${new Date(listing.created_at).toLocaleDateString()}`));

  console.log(chalk.white('\n  Packages:'));
  console.log(`    Basic: $${listing.packages.basic.price} (${listing.packages.basic.delivery_days}d)`);
  console.log(`    Standard: $${listing.packages.standard.price} (${listing.packages.standard.delivery_days}d)`);
  console.log(`    Premium: $${listing.packages.premium.price} (${listing.packages.premium.delivery_days}d)`);

  if (listing.analytics) {
    console.log(chalk.white('\n  Analytics:'));
    console.log(`    Impressions: ${listing.analytics.impressions}`);
    console.log(`    Clicks: ${listing.analytics.clicks}`);
    console.log(`    Orders: ${listing.analytics.orders}`);
    console.log(`    Revenue: $${listing.analytics.revenue}`);
    if (listing.analytics.conversion_rate) {
      console.log(`    Conversion: ${(listing.analytics.conversion_rate * 100).toFixed(2)}%`);
    }
  }

  console.log('');
}

/**
 * Get color for status
 */
function getStatusColor(status: ListingStatusType) {
  const colors: Record<ListingStatusType, typeof chalk.yellow> = {
    draft: chalk.yellow,
    active: chalk.green,
    paused: chalk.blue,
    archived: chalk.gray
  };
  return colors[status] || chalk.white;
}

/**
 * Get icon for status
 */
function getStatusIcon(status: ListingStatusType): string {
  const icons: Record<ListingStatusType, string> = {
    draft: '📝',
    active: '✅',
    paused: '⏸️',
    archived: '📦'
  };
  return icons[status] || '•';
}

program.parse();
