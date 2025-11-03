# Questions Framework

**Deep Dive Question Banks for P0 Services**

---

## Overview

This document provides comprehensive question banks for each P0 priority service. Use these during the Discovery section of your onboarding call (Section 2, minutes 2-30).

**How to Use:**
1. **Start with Universal Business Questions** (all projects)
2. **Then use Service-Specific Technical Questions** (based on their need)
3. **Ask follow-ups** when answers are interesting or vague
4. **Don't ask everything** - be selective based on conversation flow

**Key Principle:** Questions should feel like conversation, not interrogation. Weave them naturally based on client's responses.

---

## Universal Business Context Questions

**Use for ALL projects regardless of service type**

### Business Impact & Motivation

**Primary Questions:**
1. "What triggered you reaching out now? What made this urgent?"
2. "How is this problem impacting your business today?"
   - Revenue loss?
   - Cost increase?
   - Team productivity?
   - Customer experience?
   - Competitive disadvantage?

3. "What happens if you don't solve this in the next 3-6 months?"
4. "What does success look like from a business perspective?"
5. "How will you measure ROI on this investment?"

**Follow-Up Probes:**
- "Can you quantify that impact? Roughly how much is this costing you?"
- "Give me a specific example of when this caused a problem"
- "Who else in the company feels this pain?" (IT, sales, customers, etc.)
- "Is this getting better, worse, or staying the same over time?"

### Stakeholders & Decision Process

**Primary Questions:**
6. "Who else is involved in the decision to move forward?"
   - Just you?
   - CTO, CEO, CFO approval needed?
   - Team consensus?

7. "What's your decision-making timeline?"
8. "What criteria are you using to evaluate solutions/consultants?"
9. "Are you talking to other consultants/developers about this?"
10. "What would make you choose one consultant over another?"

**Follow-Up Probes:**
- "Does [decision maker] have specific concerns I should address in the proposal?"
- "What's their technical background?" (affects proposal language)
- "When do they typically meet to approve projects like this?"

### Past Attempts & Vendor History

**Primary Questions:**
11. "Have you tried to solve this before? What happened?"
12. "Have you worked with consultants or developers on similar projects?"
    - How did that go?
    - What did they do well?
    - What would you want done differently this time?

13. "What did you learn from those experiences?"

**Follow-Up Probes:**
- "Why didn't that solution stick?"
- "Was the issue technical execution, communication, or something else?"
- "What would success have looked like in that project?"

**Red Flags to Watch For:**
- 🚩 Blames every previous vendor (may be unreasonable client)
- 🚩 Can't explain why previous solutions failed (lack of insight)
- 🚩 Expectations were unrealistic ("they promised it'd take 1 week")

---

## Service-Specific Questions

---

## A. Code Refactoring (Vibe Code Cleanup)

**Service:** Transform legacy code using enterprise-grade refactoring patterns

### Technical Discovery

**Codebase Scope & Complexity**

1. "How big is the codebase we're talking about?"
   - Number of files?
   - Estimated lines of code?
   - Which areas need the most attention?

2. "What's the tech stack?"
   - Frontend: React, Vue, Angular, vanilla JS?
   - Backend: Node.js, Python, Ruby, Java?
   - Database: PostgreSQL, MySQL, MongoDB?
   - Other: TypeScript, testing frameworks, build tools?

3. "How old is this codebase?"
   - Original build: when and by whom?
   - Last major refactoring: when?
   - Historical context: why is it in current state?

4. "Do you have automated tests?"
   - Test coverage percentage?
   - Unit, integration, e2e?
   - Are tests maintained or outdated?

**Follow-Up Probes:**
- "Which files or modules are the scariest to touch?"
- "Where does technical debt hurt most?"
- "What patterns or anti-patterns do you see repeatedly?"

**Code Quality Assessment**

5. "On a scale of 1-10, how maintainable is the codebase today?"
6. "What specific code smells are you experiencing?"
   - God classes/files (too much responsibility)?
   - Tight coupling (changing one thing breaks others)?
   - Duplication (copy-paste code)?
   - Unclear naming?
   - Missing documentation?
   - Nested conditionals (hard to reason about)?

7. "Can you show me an example?" (screen share a file)
   - "Walk me through what makes this hard to work with"
   - "What would you want this to look like instead?"

**Follow-Up Probes:**
- "How often do you introduce bugs when adding features?" (quality indicator)
- "How long does code review take?" (complexity indicator)
- "Do new developers struggle to onboard?" (clarity indicator)

**Development Velocity & Pain Points**

8. "How has development velocity changed over time?"
   - How long did features take 6 months ago vs now?
   - Rough percentage: time spent on new features vs bug fixes?

9. "What's the most frustrating thing about working in this codebase?"
   - For you personally?
   - What does your team complain about?

10. "Where do you waste the most time?"
    - Understanding existing code?
    - Hunting down bugs?
    - Merge conflicts?
    - Refactoring before feature work?

11. "Are developers frustrated? Threatening to quit?"

**Follow-Up Probes:**
- "Give me an example: last feature you built, how long did it take? Why?"
- "What percentage of PRs require multiple revision rounds?" (quality signal)
- "How often do you have to explain code to teammates?" (clarity signal)

**Desired Outcomes**

12. "What does 'clean code' mean to you?"
    - What would good look like?
    - What patterns or principles matter most?

13. "After refactoring, what should be different?"
    - Faster feature development? (how much faster?)
    - Fewer bugs? (quantify if possible)
    - Easier onboarding?
    - Better test coverage?

14. "What are you NOT trying to fix?" (scope boundaries)
    - Performance optimization?
    - New features?
    - UI/UX redesign?
    - Database restructuring?

15. "What constraints exist?"
    - Can't rewrite from scratch (must be incremental)?
    - Must maintain backward compatibility?
    - Limited budget/time?
    - Can't introduce breaking changes?

**Follow-Up Probes:**
- "If we could only improve ONE thing, what delivers most value?"
- "How would you know refactoring was successful 3 months later?"
- "What metrics matter most: speed, quality, developer happiness?"

**Team & Process**

16. "How many developers work in this codebase?"
17. "What's their skill level and experience?"
18. "Do you have coding standards or style guides?"
19. "What's your code review process?"
20. "Do you use linters, formatters, static analysis?"

**Follow-Up Probes:**
- "Will your team be involved in refactoring or just me?"
- "Do you want pair programming or async code review?"
- "What documentation format does your team prefer?"

---

## B. LLM Cost & Performance Optimization

**Service:** Reduce OpenAI/Claude API bills by 50-80% without hurting quality

### Business & Financial Discovery

**Current Costs**

1. "What's your current monthly AI spend?"
   - Exact number or rough estimate?
   - Which providers? (OpenAI, Anthropic, Google, other)
   - What's included in that number? (just APIs or also compute/storage?)

2. "How fast are costs growing?"
   - Month-over-month percentage increase?
   - What's driving the growth: more users, more features, both?

3. "At what point do costs become unsustainable?"
   - What's your breaking point?
   - Are investors or CFO concerned?

4. "What's your current cost per user? Cost per request?"
5. "What are your target unit economics?"

**Follow-Up Probes:**
- "Do costs scale linearly with users or faster?" (efficiency signal)
- "Have costs ever spiked unexpectedly? Why?"
- "What percentage of revenue goes to AI costs?"

**Business Impact**

6. "How are AI costs impacting margins and profitability?"
7. "Is this preventing you from adding new AI features?"
8. "Are investors asking about path to profitability?"
9. "What happens if costs double again?"

**Follow-Up Probes:**
- "At what cost per user does the business model work?"
- "Are you considering raising prices because of AI costs?"
- "Has this affected your ability to raise funding?"

### Technical Architecture Discovery

**Current Setup**

10. "What LLM-powered features do you have in production?"
    - Chatbot?
    - Content generation?
    - RAG (Retrieval Augmented Generation)?
    - AI agents?
    - Summarization?
    - Classification/tagging?
    - Code generation?
    - Other?

11. "For each feature, which models do you use?"
    - GPT-4o, GPT-4o-mini, GPT-3.5?
    - Claude 3.5 Sonnet, Claude 3 Opus/Haiku?
    - Gemini Pro/Flash?
    - Fine-tuned models?
    - Mix of providers?

12. "What's your request volume?"
    - Requests per day or month (total)?
    - Breakdown by feature if known?
    - Average prompt size (tokens)?
    - Average completion size?

13. "What's your architecture?"
    - Direct API calls or framework (LangChain, LlamaIndex, custom)?
    - Streaming or batch?
    - Real-time or async?

**Follow-Up Probes:**
- "Walk me through your most expensive feature - how does it work?"
- "Do you know which feature costs the most?" (visibility signal)
- "Are some features much heavier than expected?"

**Optimization Attempts**

14. "Have you implemented any cost optimizations yet?"
    - Caching? (semantic caching, prompt caching, both, neither)
    - Model routing? (different models for different tasks)
    - Batch processing? (using OpenAI Batch API)
    - Output length limits?
    - Prompt compression?

15. "If yes, what savings did you see?"
16. "If yes, what didn't work or was harder than expected?"
17. "What stopped you from optimizing further?"
    - Lack of expertise?
    - Lack of time?
    - Fear of hurting quality?
    - Don't know where to start?

**Follow-Up Probes:**
- "What's your cache hit rate if you have caching?" (50%+ is good)
- "How do you decide which model to use for which task?"
- "Have you tried prompt engineering for token reduction?"

**Visibility & Monitoring**

18. "Do you have cost monitoring and alerting?"
19. "Can you see costs broken down by:"
    - Feature?
    - Endpoint?
    - Model?
    - User segment (power users vs casual)?

20. "Do you track cost per user or cost per feature?"
21. "Can you see where tokens are going?" (prompt vs completion)
22. "What tools do you use?"
    - OpenAI/Anthropic dashboards only?
    - LangSmith, Helicone, LangFuse?
    - Custom analytics?
    - Grafana/Datadog?

**Follow-Up Probes:**
- "Do you get surprised by bills or do you see them coming?"
- "If costs spike, can you quickly diagnose why?"
- "Do you have budget alerts set up?"

### Quality & Performance Requirements

**Quality Concerns**

23. "What's your biggest fear about optimizing costs?"
    - Hurting quality?
    - Breaking features?
    - User complaints?
    - Lower conversion/engagement?

24. "How do you measure quality today?"
    - User feedback?
    - Human eval?
    - Automated metrics (BLEU, ROUGE, custom)?
    - A/B testing?

25. "What quality metrics must not degrade?"
    - Response accuracy?
    - User satisfaction scores?
    - Conversion rates?
    - Task completion rates?

**Follow-Up Probes:**
- "Have you ever tried a cheaper model and it didn't work? Why?"
- "What makes a 'good' vs 'bad' response in your app?"
- "How would you validate that optimizations don't hurt quality?"

**Performance Requirements**

26. "What are your latency requirements?"
    - Is speed critical (real-time chat) or flexible (async generation)?
    - What's your p95 or p99 latency target?

27. "Do you use streaming?" (display tokens as generated)
28. "Are some requests more urgent than others?" (batch opportunity)

**Follow-Up Probes:**
- "Would users notice if responses took 2 seconds longer?" (caching tradeoff)
- "Are there background tasks that don't need to be real-time?"

### Context & Data

**Prompt Engineering**

29. "Can you share example prompts for your main features?"
30. "How are prompts structured?"
    - System message + user message?
    - Few-shot examples included?
    - Context window usage: how much context do you typically include?

31. "Where do prompts live?" (hardcoded, database, config files)
32. "How often do you iterate on prompts?"

**Follow-Up Probes:**
- "Are prompts unnecessarily long?" (redundancy signal)
- "Do you include full conversation history or truncate?"
- "Do you ever hit context window limits?"

**Data & Embeddings (for RAG systems)**

33. "Are you using embeddings for semantic search?"
34. "Which embedding model?" (text-embedding-3-small, large, Ada-002, other)
35. "How many documents/chunks in your vector database?"
36. "How often do you re-embed?" (daily, on change, one-time)
37. "What's your retrieval strategy?" (top-k, MMR, other)

**Follow-Up Probes:**
- "Are you re-embedding unchanged documents?" (common waste)
- "Could you use smaller embedding model without hurting accuracy?"
- "Do you cache embedding API calls?"

**Function Calling / Tools**

38. "Do you use function calling or tool use?"
39. "How many functions do you pass in each request?"
40. "Are all functions always relevant?" (selective tool availability opportunity)

**Follow-Up Probes:**
- "Could you use a cheaper model to decide which tool to call?"
- "Do you cache tool results?"

### Desired Outcomes

**Savings Targets**

41. "What cost reduction would make you happy?"
    - Percentage or dollar amount?
    - What's 'good enough' vs 'amazing'?

42. "What's your target cost per user?"
43. "At what cost level does the business model work?"

**Timeline & Urgency**

44. "When do you need to see results?"
    - Investor review coming up?
    - Budget planning for next quarter?
    - Crisis mode (costs out of control)?

45. "Are there quick wins you want first or comprehensive optimization?"

**Implementation Support**

46. "Do you want to implement optimizations yourselves or need implementation help?"
47. "What's your team's capacity for implementation?"
48. "Do you have someone who can own this after audit?"

**Follow-Up Probes:**
- "Would you prefer I prioritize by biggest savings or easiest implementation?"
- "Do you want to validate each optimization with A/B tests first?"

---

## C. Production Readiness Audit

**Service:** Ensure your app is ready for production launch (scale, security, reliability)

### Launch Context

**Current State**

1. "Where are you in the development process?"
   - Still in development?
   - Beta testing?
   - Soft launch with limited users?
   - Preparing for public launch?

2. "When's your target launch date?"
   - Hard deadline or flexible?
   - What's driving that date? (funding, marketing, customer commitments)

3. "What keeps you up at night about launching?"
   - Scale concerns?
   - Security worries?
   - Reliability/uptime?
   - Cost explosion?
   - Data loss?

4. "Have you launched products before or is this your first?"

**Follow-Up Probes:**
- "What would make you delay the launch?"
- "What's the minimum viable state for launch?"
- "Do you have a rollback plan if launch goes badly?"

**Users & Scale**

5. "How many users do you have today?"
6. "How many do you expect at launch?"
7. "How many 6 months post-launch?"
8. "How confident are you in those projections?"

9. "What user behavior are you expecting?"
   - Concurrent users?
   - Requests per second?
   - Data generated per user?
   - Storage growth rate?

**Follow-Up Probes:**
- "What if you get 10x more users than expected?" (viral scenario)
- "What's your plan for scaling up?"
- "Have you load tested at expected scale?"

### Infrastructure & Architecture

**Current Setup**

10. "Where/how is your app deployed?"
    - Cloud provider: AWS, GCP, Azure, Vercel, Heroku, other?
    - Architecture: monolith, microservices, serverless?
    - Containerization: Docker, Kubernetes?

11. "What's your tech stack?"
    - Frontend: React, Next.js, Vue, etc.?
    - Backend: Node.js, Python, Go, etc.?
    - Database: PostgreSQL, MySQL, MongoDB, etc.?
    - Caching: Redis, Memcached?
    - Queue/async: Kafka, RabbitMQ, SQS?

12. "How is your database set up?"
    - Single instance or replicated?
    - Backup strategy?
    - Connection pooling?

13. "Do you use a CDN?" (Cloudflare, CloudFront, etc.)
14. "What's your frontend hosting?" (Vercel, Netlify, S3, etc.)

**Follow-Up Probes:**
- "Why did you choose [tech/provider]?"
- "What's working well with current setup?"
- "What concerns do you have about current architecture?"

**Load Testing & Performance**

15. "Have you done load testing?"
    - What tools? (k6, Artillery, JMeter, Locust)
    - What loads did you test?
    - What did you learn?

16. "What are your performance requirements?"
    - Page load time targets?
    - API response time targets?
    - Database query time limits?

17. "Have you identified bottlenecks?"
    - Database queries?
    - External API calls?
    - Compute-heavy operations?
    - Large file uploads/downloads?

18. "How does your app perform under load today?"

**Follow-Up Probes:**
- "At what point does performance degrade?"
- "Have you simulated realistic user patterns or just stress tests?"
- "What's your slowest endpoint?"

### DevOps & Deployment

**CI/CD**

19. "What's your deployment process?"
    - Manual or automated?
    - How long does a deployment take?
    - How often do you deploy?

20. "Do you have CI/CD pipelines?"
    - What runs: tests, linting, security scans, builds?
    - Which tool: GitHub Actions, GitLab CI, CircleCI, Jenkins?

21. "What's your branching strategy?" (git flow, trunk-based, other)

**Follow-Up Probes:**
- "How confident are you in deployments?" (fear = process issue)
- "When's the last time a deployment broke production?"
- "Can you deploy on a Friday without worry?"

**Environments**

22. "What environments do you have?"
    - Dev, staging, production?
    - Are they similar (parity)?
    - How do you test before production?

23. "How do you handle database migrations?"
24. "How do you manage environment variables and secrets?"

**Follow-Up Probes:**
- "Have you had 'works on my machine' issues?"
- "Do staging and production use same infrastructure size?"
- "Do you test migrations on staging first?"

### Monitoring & Observability

**Current Monitoring**

25. "What monitoring do you have in place?"
    - APM: Datadog, New Relic, Sentry, other?
    - Logs: CloudWatch, Papertrail, Loggly?
    - Metrics: Prometheus, Grafana?
    - Uptime: Pingdom, UptimeRobot?

26. "Can you detect when something breaks?"
    - Real-time alerts?
    - How long until you notice an outage?

27. "What gets logged?"
    - Application logs?
    - Access logs?
    - Error tracking?

28. "Do you have dashboards?"
    - What metrics do you track?
    - Who looks at dashboards regularly?

**Follow-Up Probes:**
- "If your app went down right now, how would you know?"
- "What metrics do you wish you had but don't?"
- "Can you trace a request through your entire system?"

**Incident Response**

29. "Do you have an incident response plan?"
30. "Who's on-call when things break?"
31. "What's your typical time to resolve incidents?"
32. "Have you had production incidents before? What happened?"

33. "Do you have runbooks or playbooks?"
    - Documented troubleshooting steps?
    - Common fixes?

**Follow-Up Probes:**
- "What's your nightmare scenario?" (data loss, long outage, security breach)
- "How quickly can you rollback a bad deployment?"
- "Do you practice incident response or just react?"

### Security & Compliance

**Security Posture**

34. "Have you done a security audit or penetration test?"
35. "What security measures are in place?"
    - Authentication: how implemented?
    - Authorization: role-based access control?
    - Data encryption: at rest, in transit?
    - API security: rate limiting, authentication?
    - Input validation and sanitization?
    - SQL injection protection?
    - XSS protection?
    - CSRF protection?

36. "How do you manage secrets and credentials?"
    - Hardcoded (bad!) or secret manager?
    - Rotated regularly?

37. "What's your backup and disaster recovery plan?"
    - How often are backups taken?
    - Have you tested restoring from backup?
    - RTO/RPO targets?

**Follow-Up Probes:**
- "What's your most sensitive data?" (passwords, PII, payment info)
- "How would you respond to a data breach?"
- "Do you have audit logs for sensitive operations?"

**Compliance**

38. "Do you have compliance requirements?"
    - GDPR (EU data)?
    - HIPAA (healthcare)?
    - SOC 2 (enterprise customers)?
    - PCI-DSS (payment data)?
    - CCPA (California users)?

39. "Are there industry-specific regulations?"
40. "Do enterprise customers require security questionnaires or audits?"

**Follow-Up Probes:**
- "Have you talked to a compliance expert or lawyer?"
- "What's the penalty for non-compliance in your industry?"
- "Do you need compliance before launch or can it come after?"

### Data & Database

**Data Management**

41. "What data do you collect and store?"
42. "What's your data retention policy?"
43. "How do you handle user data deletion?" (GDPR right to erasure)
44. "What's your expected database size at launch? In 1 year?"

45. "Have you optimized database schema?"
    - Proper indexes?
    - Query optimization?
    - N+1 query problems?

46. "What's your database backup strategy?"
    - Automated?
    - How often?
    - Tested restores?

**Follow-Up Probes:**
- "What's your biggest table going to be?"
- "Have you thought about data archiving for old data?"
- "Do you have database monitoring and slow query alerts?"

### Costs & Scalability

**Infrastructure Costs**

47. "What's your current monthly infrastructure cost?"
48. "What do you expect costs to be at launch? At 10x scale?"
49. "Have you set up cost monitoring and alerts?"
50. "What's your budget for infrastructure?"

**Scaling Strategy**

51. "What's your auto-scaling strategy?"
    - Application servers?
    - Database?
    - Queues?

52. "Where are your bottlenecks for scaling?"
53. "Can you scale horizontally (add more servers) or only vertically (bigger servers)?"

**Follow-Up Probes:**
- "What happens if costs spike unexpectedly?"
- "At what point does scaling become too expensive?"
- "Have you considered reserved instances or savings plans?"

### Team Readiness

**Operational Preparedness**

54. "Who will be responsible for operations post-launch?"
55. "What's your on-call rotation?"
56. "Does your team have production operations experience?"
57. "What are the biggest knowledge gaps?"

58. "Do you have documentation for:"
    - Architecture and system design?
    - Deployment procedures?
    - Troubleshooting common issues?
    - API documentation?
    - Database schema?

**Follow-Up Probes:**
- "If your lead engineer quit tomorrow, could someone else run production?"
- "What scares you most about your team's readiness?"

### Desired Outcomes

**Launch Success Criteria**

59. "What does a successful launch look like?"
    - Uptime target? (99.9% = 43 minutes downtime/month)
    - Performance targets?
    - No critical bugs?

60. "What would make you consider launch a failure?"
61. "What metrics will you track post-launch?"

**Audit Expectations**

62. "What do you want from this audit?"
    - Checklist of issues?
    - Prioritized recommendations?
    - Implementation guides?
    - Help fixing critical issues?

63. "What areas concern you most?"
    - Security?
    - Scale?
    - Reliability?
    - Cost?

**Follow-Up Probes:**
- "If I only identified 3 critical issues, what would you want them to be?"
- "Do you need help implementing fixes or just recommendations?"
- "Timeline for addressing issues before launch?"

---

## Pain Point Exploration Questions

**Use these universal probes to go deeper on ANY pain point mentioned**

### Quantifying Impact
- "How much is this costing you?" (time, money, opportunity)
- "How often does this happen?" (frequency)
- "How many people/teams are affected?"
- "What's the worst-case scenario if this continues?"

### Emotional Context
- "How do you feel when this happens?" (frustration, fear, anger)
- "How does your team feel about this?"
- "What would it feel like if this was solved?"

### Root Cause
- "Why do you think this is happening?"
- "Have you always had this problem or did it start at some point?"
- "What changed that made this worse?"
- "If you had unlimited time/budget, how would you fix this?"

### Priority & Urgency
- "On a scale of 1-10, how painful is this?"
- "If you could only fix ONE thing, would it be this?"
- "What's more important: solving this quickly or solving it perfectly?"
- "What's forcing you to address this now?"

---

## Desired Outcome Questions

**Use these to clarify what success looks like**

### Vision Questions
- "Paint me a picture: 6 months after we work together, what's different?"
- "What does your team say about the improvements?"
- "What metrics have changed?"
- "What can you do now that you couldn't before?"

### Measurable Success
- "How will you KNOW this project was successful?"
- "What numbers need to improve?"
- "What behaviors should change?"
- "What feedback will tell you it worked?"

### Priorities
- "If you could only achieve ONE thing, what delivers most value?"
- "What's must-have vs nice-to-have?"
- "What would make you say 'this was worth every penny'?"
- "What would make you refer me to others?"

---

## Qualification Red Flags Questions

**Ask these to identify walk-away situations**

### Budget Reality Check
- "To make sure I propose the right solution, can you share what budget you've allocated?" (see call-script.md for variations)
- "Have you gotten quotes from others? What range are they proposing?"
- "Is budget approved or does it need approval?"

### Timeline Sanity Check
- "Why is [date] the deadline?"
- "What happens if we miss that date by 2 weeks?"
- "Is this deadline flexible or absolutely firm?"

### Decision Authority
- "Walk me through your approval process"
- "Who has final say on moving forward?"
- "What criteria will they use to decide?"
- "Has a similar project been approved before?"

### Technical Feasibility
- "Are there any constraints that might make this impossible?"
- "What worries you most about feasibility?"
- "Have others told you this can't be done?"

---

## Follow-Up Question Techniques

### The "Why" Ladder (Ask why 3 times)
**Example:**
- Client: "Our codebase is hard to maintain"
- You: "Why is it hard?" → "It's tangled and unclear"
- You: "Why did it get tangled?" → "We rushed features without planning"
- You: "Why rush?" → "Pressure from investors to show progress"
- **Now you understand root cause: investor pressure → rushed development → technical debt**

### The Specific Example Technique
**When client gives vague answer:**
- Client: "Performance is slow"
- You: "Can you give me a specific example of when slowness caused a problem?"
- Client: "Last week a customer complained checkout took 30 seconds"
- **Now you have concrete, actionable information**

### The Silence Technique
**After asking deep question, be quiet:**
- Most consultants rush to fill silence
- Client will elaborate if you wait 3-5 seconds
- Often the most valuable insights come AFTER initial answer
- Resist urge to speak immediately

### The Hypothetical Technique
**Help client envision solutions:**
- "If budget weren't a constraint, what would you do?"
- "If you could start over, what would you do differently?"
- "What would the ideal solution look like?"
- **Reveals what they really want vs what they think they can afford**

---

## Customizing Questions for Your Services

**If you offer services beyond these P0 three:**

### Creating Your Question Bank
1. **Start with Universal Business Questions** (always relevant)
2. **Identify your service's key decision factors:**
   - What information do you NEED to create accurate proposal?
   - What details affect pricing?
   - What technical constraints matter?
   - What defines success in your service?

3. **Structure questions in 4 categories:**
   - Business context (why this matters)
   - Current state (where they are today)
   - Technical details (specifics of implementation)
   - Desired outcomes (where they want to be)

4. **Test and refine:**
   - Which questions get best responses?
   - Which reveal deal-breakers early?
   - Which uncover upsell opportunities?
   - Which build trust and credibility?

---

## Question Best Practices

### Do:
✅ Ask open-ended questions ("Tell me about..." vs "Do you have...")
✅ Follow up on interesting answers
✅ Ask for specific examples
✅ Listen actively, don't just wait to talk
✅ Take notes (they'll appreciate thoroughness)
✅ Admit when you don't know something
✅ Ask permission to dig deeper ("Can I probe on that?")

### Don't:
❌ Rapid-fire questions (feels like interrogation)
❌ Ask questions you could have researched beforehand
❌ Ask multiple questions in one breath
❌ Use jargon client might not understand
❌ Ask leading questions ("Don't you think X is the problem?")
❌ Skip questions because call is running long (better to reschedule than miss critical info)

---

## Conclusion

These questions are your toolkit. You won't ask all of them in one call. Choose the most relevant based on:
- Client's sophistication level
- Project complexity
- Time available
- What you've already learned

**Goal:** Understand their problem deeply enough to propose perfect solution. Every question should serve that goal.
