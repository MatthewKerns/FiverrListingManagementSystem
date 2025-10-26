import { z } from 'zod';

// Enums
export const ListingStatus = z.enum(['draft', 'active', 'paused', 'archived']);
export const ServiceCategory = z.enum([
  'auth-fix',
  'database-setup',
  'docker-setup',
  'email-setup',
  'deployment',
  'ai-integration',
  'consulting-audit',
  'consulting-ai',
  'clerk-convex-setup',
  'convex-setup',
  'resend-email-setup',
  'aws-service-setup',
  'ci-cd-pipeline',
  'stripe-integration',
  'webhook-debugging',
  'database-migration',
  'api-rate-limiting',
  'code-refactoring'
  // 'redis-caching' - P1: Not immediate priority
]);

// Asset Schema
export const AssetSchema = z.object({
  type: z.enum(['image', 'video']),
  prompt: z.string().describe('AI prompt used to generate this asset'),
  url: z.string().url().optional().describe('URL to hosted asset'),
  local_path: z.string().optional().describe('Local file path'),
  variations: z.array(z.string()).optional().describe('Alternative versions'),
  selected: z.number().optional().describe('Index of selected variation')
});

// Package Schema (Fiverr tier pricing)
export const PackageSchema = z.object({
  name: z.string().describe('Package tier name: Basic, Standard, or Premium'),
  description: z.string().max(100).describe('Brief package description'),
  price: z.number().positive().describe('Price in USD'),
  delivery_days: z.number().positive().int().describe('Delivery time in days'),
  revisions: z.number().nonnegative().int().describe('Number of revisions included'),
  features: z.array(z.string()).describe('List of features included in this package')
});

// Analytics Schema
export const AnalyticsSchema = z.object({
  impressions: z.number().default(0).describe('Total views'),
  clicks: z.number().default(0).describe('Total clicks'),
  orders: z.number().default(0).describe('Total orders'),
  revenue: z.number().default(0).describe('Total revenue generated'),
  conversion_rate: z.number().default(0).describe('Orders / Clicks ratio'),
  average_rating: z.number().min(0).max(5).optional().describe('Average customer rating'),
  response_time: z.number().optional().describe('Average response time in hours'),
  completion_rate: z.number().min(0).max(100).optional().describe('Order completion rate %'),
  last_updated: z.string().datetime().optional().describe('Last analytics update timestamp')
});

// FAQ Schema
export const FAQSchema = z.object({
  question: z.string().max(100),
  answer: z.string().max(300)
});

// Add-on Schema
export const AddonSchema = z.object({
  title: z.string().max(50),
  description: z.string().max(150),
  price: z.number().positive(),
  delivery_days: z.number().positive().int()
});

// Variation Schema (for A/B testing)
export const VariationSchema = z.object({
  field: z.string().describe('Field being tested (e.g., title, description)'),
  value: z.string().describe('Alternative value to test'),
  performance: z.number().optional().describe('Performance metric (e.g., CTR, conversion)'),
  created_at: z.string().datetime(),
  impressions: z.number().default(0),
  clicks: z.number().default(0)
});

// Main Listing Schema
export const ListingSchema = z.object({
  // Metadata
  id: z.string().describe('Unique identifier'),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  status: ListingStatus,
  version: z.number().default(1),

  // Classification
  category: ServiceCategory,
  tags: z.array(z.string()).max(5).describe('Internal organization tags'),
  keywords: z.array(z.string()).describe('SEO keywords'),

  // Fiverr Fields
  title: z.string().min(15).max(80).describe('Fiverr gig title'),
  url_slug: z.string().optional().describe('Custom URL slug'),
  description: z.string().min(100).max(1200).describe('Full gig description'),
  category_id: z.string().optional().describe('Fiverr category ID'),
  subcategory_id: z.string().optional().describe('Fiverr subcategory ID'),

  // Search Tags (Fiverr specific)
  search_tags: z.array(z.string().max(20)).max(5).describe('Fiverr search tags'),

  // FAQs
  faqs: z.array(FAQSchema).max(10),

  // Requirements (questions for buyers)
  requirements: z.array(z.string()).max(10).describe('Questions to ask buyers'),

  // Packages (Basic, Standard, Premium)
  packages: z.object({
    basic: PackageSchema,
    standard: PackageSchema,
    premium: PackageSchema
  }),

  // Add-ons (optional extras)
  addons: z.array(AddonSchema).optional(),

  // Assets
  assets: z.object({
    hero_image: AssetSchema.optional(),
    thumbnail: AssetSchema.optional(),
    gallery: z.array(AssetSchema).max(3).optional(),
    video: AssetSchema.optional()
  }),

  // Performance Tracking
  analytics: AnalyticsSchema.optional(),

  // A/B Testing
  variations: z.array(VariationSchema).optional(),

  // Internal Notes
  notes: z.string().optional().describe('Internal planning notes'),
  competitor_research: z.array(z.string()).optional().describe('URLs of competitor gigs'),

  // Quick Start Guide (new field)
  quick_start_guide: z.string().optional().describe('Path to quick start guide for this service'),

  // Source implementations (for reference)
  reference_implementations: z.array(z.string()).optional().describe('Paths to reference implementations')
});

// Type exports
export type Listing = z.infer<typeof ListingSchema>;
export type Package = z.infer<typeof PackageSchema>;
export type Analytics = z.infer<typeof AnalyticsSchema>;
export type Asset = z.infer<typeof AssetSchema>;
export type FAQ = z.infer<typeof FAQSchema>;
export type Addon = z.infer<typeof AddonSchema>;
export type Variation = z.infer<typeof VariationSchema>;
export type ListingStatusType = z.infer<typeof ListingStatus>;
export type ServiceCategoryType = z.infer<typeof ServiceCategory>;
