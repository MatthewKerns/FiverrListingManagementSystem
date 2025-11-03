import { Listing, Package, FAQ } from '../schemas/index.js';

/**
 * Format a listing for easy copy/paste to Fiverr
 */
export function formatForFiverr(listing: Partial<Listing>): string {
  const sections: string[] = [];

  // Header
  sections.push('═'.repeat(80));
  sections.push('FIVERR GIG LISTING');
  sections.push(`Category: ${listing.category}`);
  sections.push(`Generated: ${new Date().toLocaleString()}`);
  sections.push('═'.repeat(80));
  sections.push('');

  // Title
  sections.push('━'.repeat(80));
  sections.push('TITLE (Copy this exactly)');
  sections.push('━'.repeat(80));
  sections.push(listing.title || '');
  sections.push(`Character count: ${listing.title?.length || 0}/80`);
  sections.push('');

  // Search Tags
  sections.push('━'.repeat(80));
  sections.push('SEARCH TAGS (Enter these 5 tags)');
  sections.push('━'.repeat(80));
  if (listing.search_tags) {
    listing.search_tags.forEach((tag, i) => {
      sections.push(`${i + 1}. ${tag} (${tag.length}/20 chars)`);
    });
  }
  sections.push('');

  // Description
  sections.push('━'.repeat(80));
  sections.push('DESCRIPTION (Copy this exactly)');
  sections.push('━'.repeat(80));
  sections.push(listing.description || '');
  sections.push('');
  sections.push(`Character count: ${listing.description?.length || 0}/1200`);
  sections.push('');

  // Packages
  if (listing.packages) {
    sections.push('━'.repeat(80));
    sections.push('PRICING PACKAGES');
    sections.push('━'.repeat(80));
    sections.push('');

    // Basic Package
    sections.push('┌─ BASIC PACKAGE ' + '─'.repeat(63));
    sections.push(formatPackage(listing.packages.basic));
    sections.push('└' + '─'.repeat(79));
    sections.push('');

    // Standard Package
    sections.push('┌─ STANDARD PACKAGE ' + '─'.repeat(60));
    sections.push(formatPackage(listing.packages.standard));
    sections.push('└' + '─'.repeat(79));
    sections.push('');

    // Premium Package
    sections.push('┌─ PREMIUM PACKAGE ' + '─'.repeat(61));
    sections.push(formatPackage(listing.packages.premium));
    sections.push('└' + '─'.repeat(79));
    sections.push('');
  }

  // Requirements
  if (listing.requirements && listing.requirements.length > 0) {
    sections.push('━'.repeat(80));
    sections.push('BUYER REQUIREMENTS (Questions to ask)');
    sections.push('━'.repeat(80));
    listing.requirements.forEach((req, i) => {
      sections.push(`${i + 1}. ${req}`);
    });
    sections.push('');
  }

  // FAQs
  if (listing.faqs && listing.faqs.length > 0) {
    sections.push('━'.repeat(80));
    sections.push('FREQUENTLY ASKED QUESTIONS');
    sections.push('━'.repeat(80));
    listing.faqs.forEach((faq, i) => {
      sections.push(`${i + 1}. Q: ${faq.question}`);
      sections.push(`   A: ${faq.answer}`);
      sections.push('');
    });
  }

  // Footer
  sections.push('═'.repeat(80));
  sections.push('END OF LISTING');
  sections.push('═'.repeat(80));
  sections.push('');
  sections.push('NEXT STEPS:');
  sections.push('1. Go to Fiverr.com → Gigs → Create a New Gig');
  sections.push('2. Copy/paste each section above into the corresponding Fiverr field');
  sections.push('3. Upload gallery images (generate using image.generator.ts)');
  sections.push('4. Review and publish');
  sections.push('');

  return sections.join('\n');
}

/**
 * Format a package for display
 */
function formatPackage(pkg: Package): string {
  const lines: string[] = [];

  lines.push(`│ Name: ${pkg.name}`);
  lines.push(`│ Description: ${pkg.description}`);
  lines.push(`│ Price: $${pkg.price} USD`);
  lines.push(`│ Delivery: ${pkg.delivery_days} day${pkg.delivery_days > 1 ? 's' : ''}`);
  lines.push(`│ Revisions: ${pkg.revisions === 999 ? 'Unlimited' : pkg.revisions}`);
  lines.push(`│`);
  lines.push(`│ Features:`);
  pkg.features.forEach(feature => {
    lines.push(`│   ✓ ${feature}`);
  });

  return lines.join('\n');
}

/**
 * Format listing as JSON for API integration (future use)
 */
export function formatAsJSON(listing: Partial<Listing>): string {
  return JSON.stringify(listing, null, 2);
}

/**
 * Format listing as markdown for documentation
 */
export function formatAsMarkdown(listing: Partial<Listing>): string {
  const sections: string[] = [];

  sections.push(`# ${listing.title}`);
  sections.push('');
  sections.push(`**Category:** ${listing.category}`);
  sections.push(`**Status:** ${listing.status}`);
  sections.push('');

  sections.push('## Description');
  sections.push('');
  sections.push(listing.description || '');
  sections.push('');

  sections.push('## Search Tags');
  sections.push('');
  if (listing.search_tags) {
    sections.push(listing.search_tags.map(tag => `\`${tag}\``).join(', '));
  }
  sections.push('');

  sections.push('## Pricing');
  sections.push('');
  if (listing.packages) {
    sections.push('| Package | Price | Delivery | Revisions |');
    sections.push('|---------|-------|----------|-----------|');
    sections.push(`| Basic | $${listing.packages.basic.price} | ${listing.packages.basic.delivery_days} days | ${listing.packages.basic.revisions} |`);
    sections.push(`| Standard | $${listing.packages.standard.price} | ${listing.packages.standard.delivery_days} days | ${listing.packages.standard.revisions} |`);
    sections.push(`| Premium | $${listing.packages.premium.price} | ${listing.packages.premium.delivery_days} days | ${listing.packages.premium.revisions === 999 ? 'Unlimited' : listing.packages.premium.revisions} |`);
  }
  sections.push('');

  sections.push('## Features by Package');
  sections.push('');
  if (listing.packages) {
    sections.push('### Basic');
    listing.packages.basic.features.forEach(f => sections.push(`- ${f}`));
    sections.push('');
    sections.push('### Standard');
    listing.packages.standard.features.forEach(f => sections.push(`- ${f}`));
    sections.push('');
    sections.push('### Premium');
    listing.packages.premium.features.forEach(f => sections.push(`- ${f}`));
  }
  sections.push('');

  if (listing.requirements && listing.requirements.length > 0) {
    sections.push('## Buyer Requirements');
    sections.push('');
    listing.requirements.forEach((req, i) => {
      sections.push(`${i + 1}. ${req}`);
    });
    sections.push('');
  }

  if (listing.faqs && listing.faqs.length > 0) {
    sections.push('## FAQ');
    sections.push('');
    listing.faqs.forEach(faq => {
      sections.push(`**Q: ${faq.question}**`);
      sections.push('');
      sections.push(`A: ${faq.answer}`);
      sections.push('');
    });
  }

  return sections.join('\n');
}

/**
 * Save listing to file in multiple formats
 */
export async function saveListingFormats(
  listing: Partial<Listing>,
  outputDir: string = './output'
): Promise<void> {
  const fs = await import('fs/promises');
  const path = await import('path');

  // Create output directory if it doesn't exist
  await fs.mkdir(outputDir, { recursive: true });

  const filename = `${listing.category}-${listing.id}`;

  // Save Fiverr copy/paste format
  await fs.writeFile(
    path.join(outputDir, `${filename}.txt`),
    formatForFiverr(listing),
    'utf-8'
  );

  // Save JSON format
  await fs.writeFile(
    path.join(outputDir, `${filename}.json`),
    formatAsJSON(listing),
    'utf-8'
  );

  // Save Markdown format
  await fs.writeFile(
    path.join(outputDir, `${filename}.md`),
    formatAsMarkdown(listing),
    'utf-8'
  );
}

/**
 * Generate quick reference card for a listing
 */
export function formatQuickReference(listing: Partial<Listing>): string {
  const lines: string[] = [];

  lines.push('╔' + '═'.repeat(78) + '╗');
  lines.push(`║ ${centerText(listing.title || '', 76)} ║`);
  lines.push('╠' + '═'.repeat(78) + '╣');
  lines.push(`║ Category: ${listing.category?.padEnd(65)} ║`);

  if (listing.packages) {
    lines.push(`║ Price Range: $${listing.packages.basic.price} - $${listing.packages.premium.price}`.padEnd(79) + '║');
    lines.push(`║ Delivery: ${listing.packages.basic.delivery_days}-${listing.packages.premium.delivery_days} days`.padEnd(79) + '║');
  }

  lines.push('╚' + '═'.repeat(78) + '╝');

  return lines.join('\n');
}

/**
 * Helper to center text
 */
function centerText(text: string, width: number): string {
  const padding = Math.max(0, width - text.length);
  const leftPad = Math.floor(padding / 2);
  const rightPad = padding - leftPad;
  return ' '.repeat(leftPad) + text + ' '.repeat(rightPad);
}
