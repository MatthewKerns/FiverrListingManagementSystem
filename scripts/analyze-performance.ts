#!/usr/bin/env tsx
import chalk from 'chalk';
import fs from 'fs/promises';
import path from 'path';
import { Listing } from '../schemas/index.js';

/**
 * Analyze performance of all active listings
 */
async function analyzePerformance() {
  console.log(chalk.blue.bold('\n📊 Fiverr Listing Performance Analysis\n'));

  try {
    const listings = await loadActiveListings();

    if (listings.length === 0) {
      console.log(chalk.yellow('No active listings found.\n'));
      return;
    }

    // Calculate totals
    const totals = listings.reduce(
      (acc, listing) => {
        const analytics = listing.analytics || {
          impressions: 0,
          clicks: 0,
          orders: 0,
          revenue: 0,
          conversion_rate: 0
        };

        return {
          impressions: acc.impressions + analytics.impressions,
          clicks: acc.clicks + analytics.clicks,
          orders: acc.orders + analytics.orders,
          revenue: acc.revenue + analytics.revenue
        };
      },
      { impressions: 0, clicks: 0, orders: 0, revenue: 0 }
    );

    // Overall metrics
    console.log(chalk.cyan('Overall Performance:'));
    console.log(`Total Impressions: ${totals.impressions}`);
    console.log(`Total Clicks: ${totals.clicks}`);
    console.log(`Total Orders: ${totals.orders}`);
    console.log(`Total Revenue: $${totals.revenue.toFixed(2)}`);

    const ctr = totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0;
    const conversionRate = totals.clicks > 0 ? (totals.orders / totals.clicks) * 100 : 0;

    console.log(`Click-Through Rate: ${ctr.toFixed(2)}%`);
    console.log(`Conversion Rate: ${conversionRate.toFixed(2)}%`);

    // Top performers
    console.log(chalk.cyan('\n🏆 Top Performing Listings:\n'));

    const sorted = [...listings].sort(
      (a, b) => (b.analytics?.revenue || 0) - (a.analytics?.revenue || 0)
    );

    sorted.slice(0, 5).forEach((listing, i) => {
      const analytics = listing.analytics || {
        impressions: 0,
        clicks: 0,
        orders: 0,
        revenue: 0
      };

      console.log(chalk.white(`${i + 1}. ${listing.title}`));
      console.log(
        chalk.gray(
          `   Revenue: $${analytics.revenue} | ` +
          `Orders: ${analytics.orders} | ` +
          `CTR: ${analytics.impressions > 0 ? ((analytics.clicks / analytics.impressions) * 100).toFixed(1) : 0}%`
        )
      );
    });

    // Category breakdown
    console.log(chalk.cyan('\n📈 Performance by Category:\n'));

    const byCategory = listings.reduce((acc, listing) => {
      if (!acc[listing.category]) {
        acc[listing.category] = {
          count: 0,
          impressions: 0,
          clicks: 0,
          orders: 0,
          revenue: 0
        };
      }

      const analytics = listing.analytics || {
        impressions: 0,
        clicks: 0,
        orders: 0,
        revenue: 0
      };

      acc[listing.category].count++;
      acc[listing.category].impressions += analytics.impressions;
      acc[listing.category].clicks += analytics.clicks;
      acc[listing.category].orders += analytics.orders;
      acc[listing.category].revenue += analytics.revenue;

      return acc;
    }, {} as Record<string, any>);

    Object.entries(byCategory).forEach(([category, stats]) => {
      console.log(chalk.white(category));
      console.log(
        chalk.gray(
          `   ${stats.count} listings | ` +
          `$${stats.revenue.toFixed(0)} revenue | ` +
          `${stats.orders} orders | ` +
          `${stats.impressions} views`
        )
      );
    });

    console.log('');
  } catch (error) {
    console.error(chalk.red('Error analyzing performance:'), error);
    process.exit(1);
  }
}

/**
 * Load all active listings
 */
async function loadActiveListings(): Promise<Listing[]> {
  const listings: Listing[] = [];
  const dir = path.join(process.cwd(), 'data', 'listings', 'active');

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
  }

  return listings;
}

analyzePerformance();
