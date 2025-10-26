import { ChatPromptTemplate } from '@langchain/core/prompts';
import { z } from 'zod';
import { createAutoLLM } from './config.js';
import {
  Listing,
  ServiceCategoryType,
  Package,
  FAQ
} from '../schemas/index.js';

/**
 * Schema for structured FAQ generation
 */
const FAQGenerationSchema = z.object({
  faqs: z.array(z.object({
    question: z.string().max(100),
    answer: z.string().max(300)
  })).max(10)
});

/**
 * Schema for structured requirements generation
 */
const RequirementsGenerationSchema = z.object({
  requirements: z.array(z.string()).max(10).describe('Questions to ask buyers before starting work')
});

/**
 * Schema for structured package generation
 */
const PackageGenerationSchema = z.object({
  basic: z.object({
    name: z.literal('Basic'),
    description: z.string().max(100),
    price: z.number().positive(),
    delivery_days: z.number().positive().int(),
    revisions: z.number().nonnegative().int(),
    features: z.array(z.string())
  }),
  standard: z.object({
    name: z.literal('Standard'),
    description: z.string().max(100),
    price: z.number().positive(),
    delivery_days: z.number().positive().int(),
    revisions: z.number().nonnegative().int(),
    features: z.array(z.string())
  }),
  premium: z.object({
    name: z.literal('Premium'),
    description: z.string().max(100),
    price: z.number().positive(),
    delivery_days: z.number().positive().int(),
    revisions: z.number().nonnegative().int(),
    features: z.array(z.string())
  })
});

/**
 * Category-specific templates for listing generation
 */
export const CATEGORY_TEMPLATES: Record<ServiceCategoryType, {
  urgentTitle: string;
  professionalTitle: string;
  friendlyTitle: string;
  keyBenefits: string[];
  commonPainPoints: string[];
}> = {
  'auth-fix': {
    urgentTitle: 'I will fix your broken authentication in 24 hours',
    professionalTitle: 'I will implement secure authentication for your application',
    friendlyTitle: 'I will help you get authentication working perfectly',
    keyBenefits: ['Secure user login', 'OAuth integration', 'Password reset flows', 'Session management'],
    commonPainPoints: ['Users can\'t login', 'Security vulnerabilities', 'Broken OAuth flows']
  },
  'docker-setup': {
    urgentTitle: 'I will setup Docker or EKS for your app today',
    professionalTitle: 'I will implement Docker and AWS EKS container solutions',
    friendlyTitle: 'I will help you containerize with Docker or Kubernetes',
    keyBenefits: ['Docker containerization', 'AWS EKS/Kubernetes orchestration', 'Production-ready configs', 'Multi-container deployments', 'CI/CD integration'],
    commonPainPoints: ['Works on my machine', 'Complex Kubernetes setup', 'EKS configuration', 'Deployment issues']
  },
  'database-setup': {
    urgentTitle: 'I will setup your database in 24 hours',
    professionalTitle: 'I will architect and implement your database solution',
    friendlyTitle: 'I will help you setup the perfect database',
    keyBenefits: ['Schema design', 'Migration scripts', 'Performance optimization', 'Backup strategy'],
    commonPainPoints: ['Slow queries', 'Data loss', 'Scaling issues']
  },
  'clerk-convex-setup': {
    urgentTitle: 'I will integrate Clerk + Convex authentication today',
    professionalTitle: 'I will implement Clerk authentication with Convex backend',
    friendlyTitle: 'I will help you setup Clerk + Convex perfectly',
    keyBenefits: ['Modern auth', 'Real-time sync', 'Type-safe queries', 'Instant setup'],
    commonPainPoints: ['Complex auth setup', 'Backend integration', 'Type safety']
  },
  'convex-setup': {
    urgentTitle: 'I will setup Convex backend in 24 hours',
    professionalTitle: 'I will implement Convex real-time backend',
    friendlyTitle: 'I will help you setup Convex the right way',
    keyBenefits: ['Real-time sync', 'Type-safe queries', 'Serverless', 'Built-in auth'],
    commonPainPoints: ['Backend complexity', 'Real-time updates', 'Type safety']
  },
  'email-setup': {
    urgentTitle: 'I will setup transactional email today',
    professionalTitle: 'I will implement production email infrastructure',
    friendlyTitle: 'I will help you setup email delivery perfectly',
    keyBenefits: ['High deliverability', 'Templates', 'Analytics', 'Bounce handling'],
    commonPainPoints: ['Emails in spam', 'Delivery issues', 'Poor design']
  },
  'deployment': {
    urgentTitle: 'I will deploy your app to production today',
    professionalTitle: 'I will setup production deployment infrastructure',
    friendlyTitle: 'I will help you deploy your app the right way',
    keyBenefits: ['Zero downtime', 'SSL/TLS', 'Auto-scaling', 'Monitoring'],
    commonPainPoints: ['Deployment failures', 'Downtime', 'Performance issues']
  },
  'ai-integration': {
    urgentTitle: 'I will build AI workflows with LangChain in 48 hours',
    professionalTitle: 'I will implement AI automation with LangChain and LangGraph',
    friendlyTitle: 'I will help you build AI workflows and automations',
    keyBenefits: ['LangChain/LangGraph integration', 'Automation workflows', 'Multi-agent systems', 'Cost optimization', 'Streaming responses'],
    commonPainPoints: ['Complex AI integrations', 'High costs', 'Workflow orchestration', 'Agent coordination']
  },
  'consulting-audit': {
    urgentTitle: 'I will audit your codebase in 48 hours',
    professionalTitle: 'I will conduct comprehensive code and architecture audit',
    friendlyTitle: 'I will help you understand your code better',
    keyBenefits: ['Security review', 'Performance analysis', 'Best practices', 'Actionable recommendations'],
    commonPainPoints: ['Technical debt', 'Security concerns', 'Performance issues']
  },
  'consulting-ai': {
    urgentTitle: 'I will consult on your AI strategy today',
    professionalTitle: 'I will provide expert AI integration consulting',
    friendlyTitle: 'I will help you plan your AI features',
    keyBenefits: ['Cost analysis', 'Architecture design', 'Provider selection', 'Implementation plan'],
    commonPainPoints: ['High AI costs', 'Poor performance', 'Integration challenges']
  },
  'resend-email-setup': {
    urgentTitle: 'I will setup Resend email in 12 hours',
    professionalTitle: 'I will implement Resend email infrastructure',
    friendlyTitle: 'I will help you setup Resend email',
    keyBenefits: ['React Email templates', 'High deliverability', 'Analytics', 'Easy integration'],
    commonPainPoints: ['Email delivery', 'Template design', 'Integration complexity']
  },
  'aws-service-setup': {
    urgentTitle: 'I will setup AWS services today',
    professionalTitle: 'I will architect and deploy AWS infrastructure',
    friendlyTitle: 'I will help you setup AWS the right way',
    keyBenefits: ['Cost optimization', 'High availability', 'Security', 'Monitoring'],
    commonPainPoints: ['High AWS costs', 'Complex setup', 'Security issues']
  },
  'ci-cd-pipeline': {
    urgentTitle: 'I will setup CI/CD pipeline in 24 hours',
    professionalTitle: 'I will implement automated deployment pipeline',
    friendlyTitle: 'I will help you automate deployments',
    keyBenefits: ['Automated testing', 'Zero downtime', 'Quality gates', 'Fast deployments'],
    commonPainPoints: ['Manual deployments', 'Broken builds', 'Slow releases']
  },
  'stripe-integration': {
    urgentTitle: 'I will integrate Stripe payments today',
    professionalTitle: 'I will implement secure Stripe payment processing',
    friendlyTitle: 'I will help you setup Stripe payments',
    keyBenefits: ['Secure payments', 'Subscription support', 'Webhook handling', 'PCI compliance'],
    commonPainPoints: ['Payment failures', 'Webhook issues', 'Security concerns']
  },
  'webhook-debugging': {
    urgentTitle: 'I will debug your webhooks in 12 hours',
    professionalTitle: 'I will troubleshoot and fix webhook issues',
    friendlyTitle: 'I will help you fix webhook problems',
    keyBenefits: ['Error diagnosis', 'Retry logic', 'Monitoring', 'Testing tools'],
    commonPainPoints: ['Failed webhooks', 'Missing events', 'Timeout issues']
  },
  'database-migration': {
    urgentTitle: 'I will migrate your database today',
    professionalTitle: 'I will execute safe database migration',
    friendlyTitle: 'I will help you migrate your database safely',
    keyBenefits: ['Zero downtime', 'Data integrity', 'Rollback plan', 'Testing'],
    commonPainPoints: ['Data loss risk', 'Downtime', 'Migration errors']
  },
  'api-rate-limiting': {
    urgentTitle: 'I will implement rate limiting in 12 hours',
    professionalTitle: 'I will setup API rate limiting and throttling',
    friendlyTitle: 'I will help you protect your API',
    keyBenefits: ['DDoS protection', 'Fair usage', 'Custom limits', 'Analytics'],
    commonPainPoints: ['API abuse', 'High costs', 'Server overload']
  },
  'code-refactoring': {
    urgentTitle: 'I will refactor your spaghetti code into clean architecture in 48 hours',
    professionalTitle: 'I will transform your legacy code using enterprise-grade refactoring patterns',
    friendlyTitle: 'I will turn your messy code into a maintainable masterpiece',
    keyBenefits: ['SOLID principles', 'Clean Architecture patterns', '3x faster development', 'Before/after metrics', 'Technical debt reduction', 'Full documentation'],
    commonPainPoints: ['Code too complex to modify', 'Features take weeks not days', 'Developers avoid legacy modules', 'Bug fixes break features', 'Technical debt crushing velocity']
  }
};

/**
 * Generate a complete listing from a category template
 */
export async function generateCompleteListing(
  category: ServiceCategoryType,
  options?: {
    tone?: 'urgent' | 'professional' | 'friendly';
    temperature?: number;
  }
): Promise<Partial<Listing>> {
  const tone = options?.tone || 'professional';
  const template = CATEGORY_TEMPLATES[category];

  if (!template) {
    throw new Error(`No template found for category: ${category}`);
  }

  // Generate all components in parallel
  const [title, description, searchTags, packages, faqs, requirements] = await Promise.all([
    generateTitle(category, tone, template),
    generateDescription(category, tone, template),
    generateSearchTags(category, template),
    generatePackages(category, template),
    generateFAQs(category, template),
    generateRequirements(category, template)
  ]);

  // Generate ID and timestamps
  const now = new Date().toISOString();
  const id = `${category}-${Date.now()}`;

  return {
    id,
    created_at: now,
    updated_at: now,
    status: 'draft',
    version: 1,
    category,
    title,
    description,
    search_tags: searchTags,
    packages,
    faqs,
    requirements,
    tags: [category],
    keywords: searchTags,
    assets: {
      gallery: []
    }
  };
}

/**
 * Generate title based on tone
 */
async function generateTitle(
  category: ServiceCategoryType,
  tone: 'urgent' | 'professional' | 'friendly',
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType]
): Promise<string> {
  switch (tone) {
    case 'urgent':
      return template.urgentTitle;
    case 'professional':
      return template.professionalTitle;
    case 'friendly':
      return template.friendlyTitle;
  }
}

/**
 * Generate description using AI
 */
async function generateDescription(
  category: ServiceCategoryType,
  tone: 'urgent' | 'professional' | 'friendly',
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType]
): Promise<string> {
  const llm = createAutoLLM({ temperature: 0.7 });

  const prompt = ChatPromptTemplate.fromTemplate(`
You are an expert Fiverr copywriter. Create a compelling gig description for {category} services.

Tone: {tone}
Key Benefits: {benefits}
Pain Points: {painPoints}

The description should:
- Be 100-1200 characters
- Start with a hook addressing the buyer's pain
- List 3-5 specific deliverables
- Include social proof or credibility
- End with a strong call-to-action

Write only the description, no extra commentary.
  `);

  const chain = prompt.pipe(llm);

  const result = await chain.invoke({
    category,
    tone,
    benefits: template.keyBenefits.join(', '),
    painPoints: template.commonPainPoints.join(', ')
  });

  return result.content.toString();
}

/**
 * Generate search tags using AI
 */
async function generateSearchTags(
  category: ServiceCategoryType,
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType]
): Promise<string[]> {
  const llm = createAutoLLM({ temperature: 0.6 });

  const SearchTagsSchema = z.object({
    tags: z.array(z.string().max(20)).max(5)
  });

  const structuredLLM = llm.withStructuredOutput(SearchTagsSchema);

  const prompt = `Generate 5 Fiverr search tags for ${category} service.

Key Benefits: ${template.keyBenefits.join(', ')}
Pain Points: ${template.commonPainPoints.join(', ')}

Each tag must be:
- Maximum 20 characters
- Highly relevant to the service
- Common search terms buyers would use
- Single word or short phrase

Return 5 tags that will maximize discoverability.`;

  const result = await structuredLLM.invoke(prompt);
  return result.tags;
}

/**
 * Generate pricing packages using AI
 */
async function generatePackages(
  category: ServiceCategoryType,
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType]
): Promise<{ basic: Package; standard: Package; premium: Package }> {
  const llm = createAutoLLM({ temperature: 0.5 });
  const structuredLLM = llm.withStructuredOutput(PackageGenerationSchema);

  const prompt = `Create 3 pricing tiers (Basic, Standard, Premium) for ${category} service on Fiverr.

Key Benefits: ${template.keyBenefits.join(', ')}

Requirements:
- Basic: Entry-level package, faster delivery, fewer features
- Standard: Most popular, balanced features and price
- Premium: Complete solution, includes everything

For each package provide:
- description (max 100 chars)
- price (in USD, Basic: $50-150, Standard: $150-350, Premium: $350-750)
- delivery_days (Basic: 2-3, Standard: 5-7, Premium: 7-14)
- revisions (Basic: 1-2, Standard: 3-5, Premium: unlimited = 999)
- features (array of strings, increasing from Basic to Premium)

Make prices competitive and realistic for the service type.`;

  const result = await structuredLLM.invoke(prompt);
  return result;
}

/**
 * Generate FAQs using AI
 */
async function generateFAQs(
  category: ServiceCategoryType,
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType]
): Promise<FAQ[]> {
  const llm = createAutoLLM({ temperature: 0.6 });
  const structuredLLM = llm.withStructuredOutput(FAQGenerationSchema);

  const prompt = `Generate 5-7 frequently asked questions for ${category} Fiverr gig.

Key Benefits: ${template.keyBenefits.join(', ')}
Common Pain Points: ${template.commonPainPoints.join(', ')}

Requirements:
- Question: max 100 characters
- Answer: max 300 characters
- Address common objections
- Build trust and credibility
- Clarify scope and process

Focus on questions buyers would actually ask before purchasing.`;

  const result = await structuredLLM.invoke(prompt);
  return result.faqs;
}

/**
 * Generate buyer requirements using AI
 */
async function generateRequirements(
  category: ServiceCategoryType,
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType]
): Promise<string[]> {
  const llm = createAutoLLM({ temperature: 0.6 });
  const structuredLLM = llm.withStructuredOutput(RequirementsGenerationSchema);

  const prompt = `Generate 3-5 questions to ask buyers when they order ${category} service.

Key Benefits: ${template.keyBenefits.join(', ')}

These questions should:
- Gather essential information to start work
- Be specific and clear
- Help avoid back-and-forth clarifications
- Set proper expectations

Examples: "What is your project timeline?", "Do you have existing code?", "What framework are you using?"`;

  const result = await structuredLLM.invoke(prompt);
  return result.requirements;
}

/**
 * Generate multiple listing variations for A/B testing
 */
export async function generateListingVariations(
  category: ServiceCategoryType
): Promise<Partial<Listing>[]> {
  const tones: Array<'urgent' | 'professional' | 'friendly'> = ['urgent', 'professional', 'friendly'];

  const variations = await Promise.all(
    tones.map(tone => generateCompleteListing(category, { tone }))
  );

  return variations;
}
