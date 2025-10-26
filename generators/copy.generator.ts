import { ChatPromptTemplate } from '@langchain/core/prompts';
import { z } from 'zod';
import { createAutoLLM } from './config.js';
import { Listing, ServiceCategoryType } from '../schemas/index.js';

/**
 * Copy variation schema for structured output
 */
const CopyVariationSchema = z.object({
  title: z.string().max(80).describe('Fiverr gig title'),
  description: z.string().max(1200).describe('Full gig description'),
  tone: z.enum(['urgent', 'professional', 'friendly']).describe('Communication tone'),
  emphasis: z.enum(['speed', 'quality', 'price']).describe('Primary value proposition'),
  search_tags: z.array(z.string().max(20)).max(5).describe('Fiverr search tags'),
  reasoning: z.string().describe('Why this variation might perform well')
});

export type CopyVariation = z.infer<typeof CopyVariationSchema>;

/**
 * Category-specific templates for copy generation
 */
const CATEGORY_TEMPLATES: Record<ServiceCategoryType, {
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
    keyBenefits: [
      'SOLID principles implementation',
      'Reduced technical debt (measured)',
      '3x faster feature development',
      'Before/after metrics report',
      'Clean Architecture patterns',
      'Comprehensive documentation'
    ],
    commonPainPoints: [
      'Code too complex to modify safely',
      'New features take weeks not days',
      'Developers avoid legacy modules',
      'Bug fixes break other features',
      'Technical debt crushing velocity'
    ]
  }
  // 'redis-caching' - P1: Not immediate priority
};

/**
 * Generate copy variations using LangChain
 */
export async function generateCopyVariations(
  listing: Partial<Listing>
): Promise<CopyVariation[]> {
  const llm = createAutoLLM({ temperature: 0.8 });

  const template = CATEGORY_TEMPLATES[listing.category!];
  if (!template) {
    throw new Error(`No template found for category: ${listing.category}`);
  }

  // Create structured output LLM
  const structuredLLM = llm.withStructuredOutput(CopyVariationSchema);

  // Create prompts for each variation
  const prompts = [
    createVariationPrompt('urgent', 'speed', template, listing),
    createVariationPrompt('professional', 'quality', template, listing),
    createVariationPrompt('friendly', 'price', template, listing)
  ];

  // Generate all variations in parallel
  const variations = await Promise.all(
    prompts.map(prompt => structuredLLM.invoke(prompt))
  );

  return variations;
}

/**
 * Create a prompt for a specific variation
 */
function createVariationPrompt(
  tone: 'urgent' | 'professional' | 'friendly',
  emphasis: 'speed' | 'quality' | 'price',
  template: typeof CATEGORY_TEMPLATES[ServiceCategoryType],
  listing: Partial<Listing>
): string {
  const toneDescriptions = {
    urgent: 'urgent and action-oriented, emphasizing quick turnaround',
    professional: 'professional and authoritative, emphasizing expertise and quality',
    friendly: 'friendly and approachable, emphasizing help and support'
  };

  const emphasisDescriptions = {
    speed: 'fast turnaround and quick delivery',
    quality: 'high quality, best practices, and professional results',
    price: 'value for money and comprehensive solutions'
  };

  return `Create a Fiverr gig listing for ${listing.category} service.

TONE: ${toneDescriptions[tone]}
EMPHASIS: ${emphasisDescriptions[emphasis]}

Key Benefits:
${template.keyBenefits.map(b => `- ${b}`).join('\n')}

Common Pain Points to Address:
${template.commonPainPoints.map(p => `- ${p}`).join('\n')}

Requirements:
1. Title MUST be 15-80 characters
2. Description MUST be 100-1200 characters
3. Use action-oriented language
4. Include specific deliverables
5. Address buyer pain points
6. End with a clear call-to-action
7. Generate 5 relevant search tags (max 20 chars each)
8. Explain your reasoning for this variation

Create compelling copy that will rank well on Fiverr and convert viewers into buyers.`;
}

/**
 * Generate a single optimized description using LangChain
 */
export async function generateDescription(
  category: ServiceCategoryType,
  tone: 'urgent' | 'professional' | 'friendly' = 'professional'
): Promise<string> {
  const llm = createAutoLLM({ temperature: 0.7 });

  const template = CATEGORY_TEMPLATES[category];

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
