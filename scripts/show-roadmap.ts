#!/usr/bin/env tsx
import chalk from 'chalk';
import fs from 'fs/promises';
import path from 'path';

/**
 * Display the ROADMAP.md file
 */
async function showRoadmap() {
  const roadmapPath = path.join(process.cwd(), 'ROADMAP.md');

  try {
    const content = await fs.readFile(roadmapPath, 'utf-8');

    // Simple markdown rendering in terminal
    const lines = content.split('\n');

    console.log('');
    for (const line of lines) {
      if (line.startsWith('# ')) {
        console.log(chalk.blue.bold(line.replace('# ', '')));
      } else if (line.startsWith('## ')) {
        console.log(chalk.cyan.bold('\n' + line.replace('## ', '')));
      } else if (line.startsWith('### ')) {
        console.log(chalk.yellow('\n' + line.replace('### ', '')));
      } else if (line.startsWith('- [x]')) {
        console.log(chalk.green('✅ ' + line.replace('- [x]', '')));
      } else if (line.startsWith('- [ ]')) {
        console.log(chalk.gray('☐ ' + line.replace('- [ ]', '')));
      } else if (line.startsWith('- ')) {
        console.log(chalk.white('  • ' + line.replace('- ', '')));
      } else if (line.startsWith('|')) {
        console.log(chalk.cyan(line));
      } else if (line.trim()) {
        console.log(chalk.white(line));
      } else {
        console.log('');
      }
    }
    console.log('');
  } catch (error) {
    console.error(chalk.red('Error reading ROADMAP.md:'), error);
    console.log(chalk.yellow('\nCreating default ROADMAP.md...'));
    await createDefaultRoadmap();
  }
}

/**
 * Create default roadmap if it doesn't exist
 */
async function createDefaultRoadmap() {
  const roadmapPath = path.join(process.cwd(), 'ROADMAP.md');

  const content = `# Fiverr Listing Roadmap

## Current Sprint (Week 1)
- [ ] First listing live
- [ ] 6 listings created
- [ ] 200+ total impressions
- [ ] First order
- [ ] <1hr response time

## Listing Pipeline

### Ready to Create
1. Docker containerization ($125)
2. Clerk + Convex combo ($395)
3. Convex setup ($195)
4. Production audit ($295)

### Needs Research
1. Resend email setup
2. AWS service setup
3. CI/CD pipeline
4. LLM cost optimization

### Ideas Backlog
1. Stripe integration
2. Webhook debugging
3. Database migrations
4. API rate limiting
5. Redis caching setup

## Performance Tracking

### Active Listings
| Title | Status | Impressions | Clicks | Orders | CTR | Revenue |
|-------|--------|------------|--------|--------|-----|---------|
| - | - | - | - | - | - | - |

### A/B Tests Running
| Listing | Variable | A | B | Winner |
|---------|----------|---|---|--------|
| - | - | - | - | - |

## Weekly Retrospective
**Week 1:**
- What worked:
- What didn't:
- Next week focus:
`;

  await fs.writeFile(roadmapPath, content);
  console.log(chalk.green('Created ROADMAP.md\n'));
  await showRoadmap();
}

showRoadmap();
