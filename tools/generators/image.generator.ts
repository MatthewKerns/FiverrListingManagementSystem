import { z } from 'zod';
import { createAutoLLM } from './config.js';
import { ServiceCategoryType } from '../schemas/index.js';

/**
 * Image prompts schema for structured output
 */
const ImagePromptsSchema = z.object({
  hero: z.string().describe('Main hero image prompt for the gig'),
  thumbnail: z.string().describe('Thumbnail/icon prompt'),
  gallery: z.array(z.string()).max(3).describe('Gallery image prompts'),
  reasoning: z.string().describe('Explanation of image choices')
});

export type ImagePrompts = z.infer<typeof ImagePromptsSchema>;

/**
 * Category-specific image themes
 */
const CATEGORY_IMAGE_THEMES: Record<ServiceCategoryType, {
  primaryColor: string;
  style: string;
  elements: string[];
  mood: string;
}> = {
  'auth-fix': {
    primaryColor: 'blue and green',
    style: 'modern, clean UI design',
    elements: ['lock icon', 'checkmark', 'user profile', 'security shield'],
    mood: 'secure, trustworthy, professional'
  },
  'docker-setup': {
    primaryColor: 'blue and white',
    style: 'technical diagram, minimal',
    elements: ['Docker whale', 'containers', 'arrows showing flow', 'server icons'],
    mood: 'organized, professional, technical'
  },
  'database-setup': {
    primaryColor: 'electric blue and dark background',
    style: 'futuristic, tech-focused',
    elements: ['database cylinders', 'connection lines', 'data nodes', 'sync indicators'],
    mood: 'modern, efficient, powerful'
  },
  'clerk-convex-setup': {
    primaryColor: 'purple and blue gradient',
    style: 'modern, sleek',
    elements: ['Clerk logo', 'Convex logo', 'authentication flow', 'real-time sync'],
    mood: 'cutting-edge, fast, modern'
  },
  'convex-setup': {
    primaryColor: 'orange and dark background',
    style: 'modern, dynamic',
    elements: ['Convex logo', 'real-time indicators', 'data flow', 'lightning bolt'],
    mood: 'fast, real-time, powerful'
  },
  'email-setup': {
    primaryColor: 'red and white',
    style: 'clean, professional',
    elements: ['email icon', 'checkmark', 'delivery indicators', 'template preview'],
    mood: 'reliable, professional, clean'
  },
  'deployment': {
    primaryColor: 'green and blue',
    style: 'technical, professional',
    elements: ['server', 'cloud', 'upload arrow', 'success checkmarks'],
    mood: 'reliable, confident, professional'
  },
  'ai-integration': {
    primaryColor: 'purple and cyan gradient',
    style: 'futuristic, glowing',
    elements: ['AI brain', 'neural network', 'chat bubbles', 'sparkles'],
    mood: 'innovative, intelligent, cutting-edge'
  },
  'consulting-audit': {
    primaryColor: 'navy blue and gold',
    style: 'professional, authoritative',
    elements: ['magnifying glass', 'code review', 'checklist', 'chart'],
    mood: 'expert, thorough, trustworthy'
  },
  'consulting-ai': {
    primaryColor: 'deep purple and gold',
    style: 'professional, futuristic',
    elements: ['AI icon', 'strategy diagram', 'lightbulb', 'chart'],
    mood: 'strategic, expert, forward-thinking'
  },
  'resend-email-setup': {
    primaryColor: 'black and white with purple accent',
    style: 'modern, minimalist',
    elements: ['Resend logo', 'email templates', 'React logo', 'delivery check'],
    mood: 'modern, developer-focused, clean'
  },
  'aws-service-setup': {
    primaryColor: 'orange and dark gray',
    style: 'professional, technical',
    elements: ['AWS logo', 'cloud infrastructure', 'services diagram', 'cost chart'],
    mood: 'enterprise, scalable, professional'
  },
  'ci-cd-pipeline': {
    primaryColor: 'green and blue',
    style: 'technical flow diagram',
    elements: ['pipeline arrows', 'build status', 'test checkmarks', 'deploy icon'],
    mood: 'automated, efficient, reliable'
  },
  'stripe-integration': {
    primaryColor: 'purple and white',
    style: 'modern, clean',
    elements: ['Stripe logo', 'credit card', 'payment flow', 'security lock'],
    mood: 'secure, trusted, professional'
  },
  'webhook-debugging': {
    primaryColor: 'red and green',
    style: 'technical, diagnostic',
    elements: ['webhook icon', 'error/success indicators', 'network flow', 'debug logs'],
    mood: 'problem-solving, technical, precise'
  },
  'database-migration': {
    primaryColor: 'blue and orange',
    style: 'technical flow',
    elements: ['database icons', 'migration arrows', 'data transfer', 'success check'],
    mood: 'safe, professional, careful'
  },
  'api-rate-limiting': {
    primaryColor: 'yellow and black',
    style: 'technical, protective',
    elements: ['shield', 'traffic meter', 'API gateway', 'throttle indicator'],
    mood: 'protective, controlled, secure'
  },
  'code-refactoring': {
    primaryColor: 'purple and teal gradient',
    style: 'before/after transformation, clean and modern',
    elements: ['messy code blocks transforming to organized', 'SOLID principles icons', 'clean architecture diagram', 'optimization arrows'],
    mood: 'transformative, professional, clarity'
  }
  // 'redis-caching' - P1: Not immediate priority
};

/**
 * Generate image prompts using LangChain
 */
export async function generateImagePrompts(
  category: ServiceCategoryType,
  title: string
): Promise<ImagePrompts> {
  const llm = createAutoLLM({ temperature: 0.8 });
  const structuredLLM = llm.withStructuredOutput(ImagePromptsSchema);

  const theme = CATEGORY_IMAGE_THEMES[category];

  const prompt = `Generate professional image prompts for a Fiverr gig about ${category}.

Service Title: ${title}

Visual Theme:
- Primary Colors: ${theme.primaryColor}
- Style: ${theme.style}
- Key Elements: ${theme.elements.join(', ')}
- Mood: ${theme.mood}

Requirements for image prompts:

HERO IMAGE (16:9 ratio):
- Should be the main visual that represents the service
- Include specific composition details (split-screen, before/after, diagram, etc.)
- Mention colors and style
- Be specific about what to show vs. what NOT to show
- 2-3 sentences max

THUMBNAIL (1:1 square):
- Simple, iconic representation
- High contrast for small display
- Single focal point
- No text
- 1-2 sentences max

GALLERY (3 images):
- Supporting visuals that show process, results, or features
- Each should tell part of the story
- Variety in composition (before/after, diagram, UI preview, etc.)
- 1-2 sentences each

Generate prompts suitable for AI image generation (Midjourney/DALL-E style).`;

  const result = await structuredLLM.invoke(prompt);
  return result;
}

/**
 * Generate a quick hero image prompt without full generation
 */
export function generateQuickHeroPrompt(category: ServiceCategoryType): string {
  const theme = CATEGORY_IMAGE_THEMES[category];

  const templates: Record<ServiceCategoryType, string> = {
    'auth-fix': `Split-screen composition: Left side shows red error "Login Failed" with frustrated user icon. Right side shows green checkmark "Access Granted" with happy user icon. ${theme.style}. ${theme.primaryColor} color scheme. No text except UI elements. 16:9 ratio.`,
    'docker-setup': `Clean technical diagram showing transformation: messy server setup (left) with arrow pointing to organized Docker containers (right). ${theme.style}. ${theme.primaryColor} color scheme. Include Docker whale logo subtly. 16:9 ratio.`,
    'database-setup': `Modern database visualization with glowing connections between nodes. Real-time sync indicators. ${theme.style}. ${theme.primaryColor}. Clean, futuristic. 16:9 ratio.`,
    'clerk-convex-setup': `Modern authentication flow diagram with Clerk and Convex logos. ${theme.style}. ${theme.primaryColor}. Show secure connection flow. 16:9 ratio.`,
    'convex-setup': `Real-time data synchronization visualization with Convex logo. ${theme.style}. ${theme.primaryColor}. Lightning-fast indicators. 16:9 ratio.`,
    'email-setup': `Professional email delivery dashboard with success indicators. ${theme.style}. ${theme.primaryColor}. Clean inbox preview. 16:9 ratio.`,
    'deployment': `Deployment pipeline from code to production. ${theme.style}. ${theme.primaryColor}. Success indicators and green checkmarks. 16:9 ratio.`,
    'ai-integration': `AI neural network with glowing nodes and connections. ${theme.style}. ${theme.primaryColor}. Chat interface with AI responses. 16:9 ratio.`,
    'consulting-audit': `Code review dashboard with quality metrics. ${theme.style}. ${theme.primaryColor}. Professional analysis charts. 16:9 ratio.`,
    'consulting-ai': `Strategic AI planning diagram with multiple pathways. ${theme.style}. ${theme.primaryColor}. Lightbulb and innovation icons. 16:9 ratio.`,
    'resend-email-setup': `Resend email template preview with React code. ${theme.style}. ${theme.primaryColor}. Modern developer interface. 16:9 ratio.`,
    'aws-service-setup': `AWS cloud architecture diagram with multiple services. ${theme.style}. ${theme.primaryColor}. Professional infrastructure layout. 16:9 ratio.`,
    'ci-cd-pipeline': `Automated pipeline flow diagram from commit to deploy. ${theme.style}. ${theme.primaryColor}. Success indicators at each stage. 16:9 ratio.`,
    'stripe-integration': `Secure payment flow with Stripe branding. ${theme.style}. ${theme.primaryColor}. Credit card and security elements. 16:9 ratio.`,
    'webhook-debugging': `Webhook flow diagram with error detection. ${theme.style}. ${theme.primaryColor}. Debug indicators and success/error states. 16:9 ratio.`,
    'database-migration': `Safe database migration visualization. ${theme.style}. ${theme.primaryColor}. Data flowing from old to new system. 16:9 ratio.`,
    'api-rate-limiting': `API gateway with rate limit controls. ${theme.style}. ${theme.primaryColor}. Shield and protection indicators. 16:9 ratio.`,
    'code-refactoring': `Split-screen before/after code transformation. ${theme.style}. ${theme.primaryColor}. Left: tangled messy code, Right: clean organized code with SOLID principles. 16:9 ratio.`
    // 'redis-caching' - P1: Not immediate priority
  };

  return templates[category];
}

/**
 * Generate thumbnail prompt
 */
export function generateQuickThumbnailPrompt(category: ServiceCategoryType): string {
  const theme = CATEGORY_IMAGE_THEMES[category];
  return `Minimal icon representing ${category}. ${theme.style}. ${theme.primaryColor}. High contrast. Single focal point. No text. Square format. Professional tech aesthetic.`;
}
