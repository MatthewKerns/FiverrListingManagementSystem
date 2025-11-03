# Pre-Call Preparation Checklist

**Purpose:** Arrive at every onboarding call prepared, confident, and ready to provide maximum value.

**Time Required:** 15-20 minutes before each call

**Why This Matters:** Preparation is the difference between a generic "How can I help you?" call and a strategic "I've researched your situation and here's what I'm thinking..." conversation. The latter wins projects.

---

## The Preparation Advantage

**Prepared Developer vs Unprepared Developer:**

| Aspect | Unprepared | Prepared (This Checklist) |
|--------|------------|---------------------------|
| **First Impression** | "So, tell me about your project..." | "I looked at your site and I saw you're using React. Based on your inquiry about refactoring..." |
| **Client Confidence** | "This person is winging it" | "Wow, they did their homework" |
| **Questions Asked** | Generic, basic | Specific, insightful |
| **Proposal Conversion** | 35-45% | 65-80% |
| **Project Outcomes** | Scope creep, misalignment | Clear expectations, smooth delivery |

**Investment:** 15-20 minutes prep → 2-3x higher conversion rate

---

## Pre-Call Preparation Checklist

**Complete 15-20 minutes before scheduled call:**

### Phase 1: Review Initial Context (3-5 minutes)

#### Step 1: Re-Read Inquiry Message
- [ ] Review their original Fiverr/Upwork/email inquiry
- [ ] Note specific details mentioned (tech stack, deadline, budget, problem)
- [ ] Identify key pain points or concerns
- [ ] Note their communication style (technical, business-focused, urgent)

**Write down:**
```
Service requested: [CODE REFACTORING]
Key problem: [Technical debt slowing feature development]
Tech stack mentioned: [React, Node.js, PostgreSQL]
Timeline: [Need done by end of Q1]
Budget indicators: [Mentioned "quality matters"]
```

---

#### Step 2: Review Calendar Booking Questions
- [ ] Check custom questions they answered when booking
- [ ] Note their stated timeline and budget range
- [ ] Review "What do you want to discuss?" field
- [ ] Check "How did you hear about me?" (context for conversation)

**Common booking question insights:**
- Budget range disclosed → Prepare pricing aligned to that range
- Timeline tight → Prepare phasing options or realistic timeline discussion
- Specific technical question → Research that specific area beforehand

---

### Phase 2: Research Client & Business (5-7 minutes)

#### Step 3: Google Their Business
- [ ] Search "[COMPANY_NAME]" in Google
- [ ] Visit their website (if exists)
- [ ] Read "About" page to understand business model
- [ ] Check if they're B2B, B2C, SaaS, e-commerce, etc.
- [ ] Note company size indicators (team page, # of employees on LinkedIn)

**Look for:**
- **Business stage:** Startup, growth, enterprise?
- **Revenue indicators:** Funded? Profitable? Bootstrapped?
- **Target market:** Who are their customers?
- **Competitive landscape:** Who are their competitors?

**Write down:**
```
Company: [Acme SaaS Inc.]
Type: [B2B SaaS, project management]
Stage: [Series A funded, ~20 employees]
Market: [Small marketing agencies]
Competitors: [Monday.com, Asana, ClickUp]
```

---

#### Step 4: LinkedIn Research (Client Contact)
- [ ] Search "[CLIENT_NAME] [COMPANY_NAME]" on LinkedIn
- [ ] Check their title/role (CEO, CTO, Developer, Product Manager?)
- [ ] Review their background (technical or business?)
- [ ] Note past companies (context for their experience level)
- [ ] Check mutual connections (trust signal)

**Decision Maker Assessment:**
- **CEO/Founder:** Likely decision maker, focused on business outcomes
- **CTO/Tech Lead:** Technical decision maker, focused on implementation
- **Product Manager:** Influences decision, focused on features/timeline
- **Developer:** May not be decision maker, needs approval from above

**Communication Strategy:**
- **Technical person:** Use technical terminology, dive into implementation
- **Business person:** Focus on outcomes, ROI, business value
- **Non-technical:** Avoid jargon, explain in plain English

**Write down:**
```
Name: [Jane Smith]
Title: [CTO]
Background: [10 years engineering, ex-Google]
Technical level: [Highly technical]
Decision authority: [Likely final decision maker]
Communication approach: [Technical depth welcome]
```

---

#### Step 5: Technology Stack Investigation
- [ ] Visit their website and inspect element (see what framework they use)
- [ ] Check built-with.com or wappalyzer.com for tech stack
- [ ] Note frameworks, libraries, hosting (if visible)
- [ ] Check if anything they mentioned conflicts with what you found
- [ ] Identify compatibility with your skills/tools

**Tech stack insights:**
- **Modern stack (Next.js, Vercel, PostgreSQL):** Progressive company, current practices
- **Legacy stack (jQuery, PHP, MySQL):** Likely dealing with technical debt
- **No-code/low-code (Webflow, WordPress):** May need education on limitations
- **Custom/unusual stack:** Assess compatibility with your expertise

**Write down:**
```
Frontend: [Next.js, React, TailwindCSS]
Backend: [Node.js, Express]
Database: [PostgreSQL]
Hosting: [Vercel]
Notable: [Using older version of React (16.x), possible upgrade needed]
```

---

#### Step 6: Check for Past Problems/Reviews
- [ ] Google "[COMPANY_NAME] reviews" (see if any customer complaints)
- [ ] Search "[COMPANY_NAME] developer" on Upwork/Fiverr (have they hired before?)
- [ ] Check Glassdoor for company culture insights (if large enough)
- [ ] Look for any red flags (lawsuits, scandals, bad press)

**Red flags to watch for:**
- Multiple bad reviews about payment issues → Request deposit upfront
- "Worst company to work for" → Consider declining
- Past developers mention scope creep → Set firm boundaries in contract
- Unrealistic investor promises → May have unrealistic expectations

**Write down:**
```
Past developer hires: [None visible on Fiverr/Upwork - first time hiring]
Reviews: [4.5 stars on G2, customers love product]
Red flags: [None identified]
```

---

### Phase 3: Technical Preparation (3-5 minutes)

#### Step 7: Review Service-Specific Questions
- [ ] Open `playbooks/03-onboarding-call/questions-framework.md`
- [ ] Find section for service they inquired about
- [ ] Scan questions to refresh your memory
- [ ] Highlight 3-5 most important questions for this specific client

**Example for Code Refactoring:**
- What specific problems are you experiencing? (slowness, bugs, hard to change)
- How many files/LOC need refactoring? (scope clarity)
- What's your test coverage? (risk assessment)
- Who will maintain this after refactoring? (skill level context)
- What's the business impact of current technical debt? (priority/urgency)

---

#### Step 8: Prepare Relevant Case Studies
- [ ] Identify 2-3 past projects similar to their situation
- [ ] Refresh your memory on outcomes/metrics
- [ ] Prepare brief summary to share on call
- [ ] Note specific challenges overcome that are relevant

**Case Study Template:**
```
Client: [SaaS company, 15K users]
Problem: [React codebase with 10K LOC, no tests, slow feature development]
Solution: [Refactored to Clean Architecture, added test coverage]
Results: [3x faster feature development, 80% test coverage, zero regressions]
Timeline: [4 weeks]
```

**Have 2-3 ready to reference during call**

---

#### Step 9: Review Your Methodology/Framework
- [ ] Refresh on your specific approach for this service
- [ ] For code refactoring: Review Clean Architecture principles
- [ ] For auth setup: Review Clerk + Convex patterns
- [ ] For AI integration: Review LangChain best practices
- [ ] Prepare to explain in 2-3 minutes (don't over-explain)

**Methodology Talking Points:**
```
Approach: Clean Architecture + best-practices-guide
Key principles: SOLID, domain-driven design, separation of concerns
Deliverables: Refactored code, tests, documentation, ADRs
Differentiator: Public methodology (transparency = trust)
```

---

### Phase 4: Logistics Setup (2-3 minutes)

#### Step 10: Prepare Note-Taking
- [ ] Open `playbooks/03-onboarding-call/note-taking-template.md`
- [ ] Create new file: `notes/[CLIENT_NAME]-[DATE]-onboarding.md`
- [ ] Pre-fill known information (name, company, service, date)
- [ ] Have template ready to capture call notes
- [ ] Place window side-by-side with Zoom (easy to type during call)

**Alternative:** Use Notion, Google Docs, or physical notebook (whatever you're fastest with)

---

#### Step 11: Test Call Environment
- [ ] Zoom/Google Meet link is working (click and verify)
- [ ] Audio input/output working (test with system preferences)
- [ ] Video camera working (if doing video call)
- [ ] Good lighting (if video)
- [ ] Quiet environment (close door, silence phone)
- [ ] Water/coffee nearby (you'll be talking for 30-60 minutes)

**Pro tip:** Join Zoom room 2 minutes early to handle any technical issues before client joins

---

#### Step 12: Set the Mood
- [ ] Close all distracting tabs (Twitter, Reddit, email)
- [ ] Silence phone and notifications
- [ ] Close Slack/Discord
- [ ] Set status to "In a meeting" (if using Slack)
- [ ] Bathroom break (avoid interruptions)
- [ ] Stand up and stretch (energy boost)
- [ ] Deep breath (calm, confident mindset)

**Mental Preparation:**
- You are the EXPERT. They came to YOU for help.
- You are ADVISING, not begging for work
- This is a TWO-WAY evaluation (you're also deciding if you want to work with them)
- Genuine CURIOSITY about their problem (not just "making a sale")

---

## Pre-Call Research Template

**Copy this template for each call:**

```markdown
# Pre-Call Research: [CLIENT_NAME]

**Date:** [DATE]
**Time:** [TIME]
**Service:** [SERVICE_NAME]

---

## Initial Context

**From inquiry message:**
- Problem: [DESCRIBE]
- Tech stack: [LIST]
- Timeline: [TIMELINE]
- Budget indicators: [WHAT THEY SAID]
- Key concerns: [LIST]

**From booking questions:**
- Budget range: [RANGE]
- Timeline: [TIMELINE]
- Discussion topics: [WHAT THEY WANT TO DISCUSS]
- Referral source: [HOW THEY FOUND YOU]

---

## Client Research

**Company:**
- Name: [COMPANY]
- Type: [B2B/B2C/SaaS/etc]
- Stage: [STARTUP/GROWTH/ENTERPRISE]
- Size: [EMPLOYEES]
- Website: [URL]
- Business model: [DESCRIBE]

**Contact:**
- Name: [NAME]
- Title: [TITLE]
- LinkedIn: [URL]
- Background: [SUMMARY]
- Technical level: [HIGH/MEDIUM/LOW]
- Decision authority: [YES/NO/UNKNOWN]

**Tech Stack:**
- Frontend: [TECH]
- Backend: [TECH]
- Database: [TECH]
- Hosting: [TECH]
- Notable: [ANYTHING INTERESTING]

**Red Flags:**
- [NONE or LIST ANY CONCERNS]

---

## Preparation Notes

**Key Questions to Ask:**
1. [QUESTION 1]
2. [QUESTION 2]
3. [QUESTION 3]

**Relevant Case Studies:**
1. [CLIENT/SITUATION/OUTCOME]
2. [CLIENT/SITUATION/OUTCOME]

**Methodology Talking Points:**
- [KEY PRINCIPLE 1]
- [KEY PRINCIPLE 2]
- [DIFFERENTIATOR]

**Pricing Strategy:**
- Suggested range: [BASED ON SCOPE]
- Comparable past projects: [EXAMPLES]

---

## Call Strategy

**Communication Approach:**
[Technical depth / Business focus / Non-technical explanation]

**Potential Concerns to Address:**
1. [CONCERN 1]
2. [CONCERN 2]

**Upsell Opportunities:**
[Any additional services they might need?]

**Walk-Away Criteria:**
[What would make this a bad fit?]

---

## Post-Call Follow-Up Plan

**Proposal Timeline:** [Deliver within 48 hours]
**Next Steps:** [What will you do after call?]
```

---

## Service-Specific Preparation Tips

### For Code Refactoring (Vibe Code Cleanup)

**Before call:**
- [ ] Review Clean Architecture principles
- [ ] Refresh on SOLID principles
- [ ] Have @matthewkerns/best-practices-guide open (reference if needed)
- [ ] Prepare to ask about current test coverage
- [ ] Prepare to discuss metrics (cyclomatic complexity, coupling)

**Key talking points:**
- "I use Clean Architecture + public best-practices guide (you can audit before hiring)"
- "Typical results: 3x faster feature development, measured via metrics"
- "Deliverables: Refactored code, tests, documentation, ADRs"

---

### For Clerk + Convex Setup (Auth Integration)

**Before call:**
- [ ] Review Clerk documentation (refresh on features)
- [ ] Review Convex auth patterns
- [ ] Prepare to ask about required auth features (email, social, MFA, etc.)
- [ ] Check if they already have accounts (Clerk, Convex)
- [ ] Prepare to discuss user role management

**Key talking points:**
- "I've done 8 Clerk + Convex integrations, most recently for [TYPE OF COMPANY]"
- "Basic auth in 2-3 hours, full setup (roles, protected routes) in 1-2 days"
- "I know the edge cases (email verification, password reset, session management)"

---

### For AI Integration (ChatGPT, Claude API)

**Before call:**
- [ ] Review LangChain documentation
- [ ] Refresh on structured output with Zod
- [ ] Prepare to ask about use case (chatbot, content generation, data analysis)
- [ ] Check current AI market (pricing, rate limits)
- [ ] Prepare to discuss cost optimization

**Key talking points:**
- "I use LangChain structured output with Zod schemas (reliable, type-safe)"
- "I've built 15+ AI features, from chatbots to multi-agent systems"
- "I can show you cost optimization strategies (caching, prompt engineering)"

---

### For Database Setup (Supabase, PostgreSQL)

**Before call:**
- [ ] Review database normalization principles
- [ ] Refresh on indexing strategies
- [ ] Prepare to ask about data volume and query patterns
- [ ] Check if they need multi-tenancy
- [ ] Prepare to discuss backup/recovery strategies

**Key talking points:**
- "I follow normalization best practices + indexing for optimal performance"
- "I've set up 20+ production databases, from simple CRUD to multi-tenant SaaS"
- "I can design for scale (from 100 users to 1M+ users)"

---

### For Consulting/Audit Services

**Before call:**
- [ ] Review frameworks for this service type (see playbooks/03-onboarding-call/)
- [ ] Prepare list of common findings (what you typically discover)
- [ ] Have sample audit report ready to show (if appropriate)
- [ ] Prepare to discuss deliverable format and timeline

**Key talking points:**
- "I've done [N] audits for companies at your stage"
- "Typical findings: [COMMON ISSUES IN THIS DOMAIN]"
- "Deliverable: [FORMAT], delivered in [TIMELINE]"

---

## Common Mistakes to Avoid

### Don't Over-Prepare
❌ **Mistake:** Spending 2 hours researching every detail
✅ **Fix:** 15-20 minutes is enough. Preparation has diminishing returns.

### Don't Skip Preparation
❌ **Mistake:** "I'll just wing it, I know this service well"
✅ **Fix:** Even 10 minutes of prep doubles your credibility

### Don't Forget to Review Past Context
❌ **Mistake:** Asking them to repeat what they already told you in inquiry
✅ **Fix:** "You mentioned in your message that [X]. Can you tell me more about..."

### Don't Prepare a Pitch
❌ **Mistake:** Preparing a sales pitch or scripted monologue
✅ **Fix:** Prepare QUESTIONS, not answers. Discovery call is about listening.

### Don't Assume Technical Level
❌ **Mistake:** Using jargon with non-technical client (or over-explaining to technical client)
✅ **Fix:** LinkedIn research tells you their background. Adjust accordingly.

---

## Emergency: Last-Minute Preparation (5 Minutes)

**If you only have 5 minutes:**

### Speed Prep Checklist
1. **Re-read inquiry** (1 minute) - What do they need?
2. **Google their company** (2 minutes) - What do they do?
3. **LinkedIn their contact** (1 minute) - Technical or business person?
4. **Open note template** (30 seconds) - Ready to capture info
5. **Deep breath** (30 seconds) - Calm, confident mindset

**You're ready.** Not ideal, but better than nothing.

---

## Measuring Preparation Impact

**Track Over Time:**

| Metric | Unprepared Calls | Prepared Calls (This Checklist) |
|--------|------------------|----------------------------------|
| **Proposal Conversion** | 35-45% | 65-80% |
| **Client Feedback** | "Good chat" | "You really understood our needs" |
| **Proposal Time** | 5-7 hours | 3-4 hours (more context from call) |
| **Scope Creep** | Frequent | Rare (better alignment upfront) |
| **Your Confidence** | 6/10 | 9/10 |

**Self-Assessment After Each Call:**
- Did I reference their specific situation? (shows I did research)
- Did I ask insightful questions? (shows expertise)
- Did I mention relevant case studies? (builds credibility)
- Did client seem impressed? (verbal cues: "Wow", "Great question", etc.)

**Adjust preparation based on results:**
- If conversions are low → Increase research depth
- If calls feel generic → Add more client-specific context
- If scope issues arise → Focus more on technical deep-dive in prep

---

## Preparation Best Practices

### Time Management
- **Schedule prep time:** Block 20 minutes before call on calendar
- **Don't prep too early:** Do it <1 hour before call (info stays fresh)
- **Buffer overruns:** Sometimes research takes 25 minutes. That's fine.

### Research Tools
- **Browser tabs:** Company site, LinkedIn, booking questions, note template
- **Second monitor:** Notes on one screen, Zoom on other (if available)
- **Quick bookmarks:** Save commonly used tools (LinkedIn, BuiltWith, Wappalyzer)

### Mental Preparation
- **Confidence mindset:** You're the expert. They need your help.
- **Curiosity mindset:** Genuinely interested in their problem.
- **Consultant mindset:** Advising, not selling.
- **No desperation:** If it's not a fit, walk away. Plenty of other clients.

---

## Post-Preparation: During the Call

**How Preparation Pays Off:**

### Opening (First 2 Minutes)
```
"Hi [NAME]! Thanks for taking the time. I had a chance to look at [COMPANY] before our call. I saw you're using [TECH_STACK] and dealing with [PROBLEM]. I've done this [N] times for companies at your stage. I'm excited to learn more and see if I can help."
```

**Impact:** Instant credibility. They know you did your homework.

---

### Discovery Questions (Minutes 5-30)
- Reference research: "I noticed on your site that [OBSERVATION]. How is that working for you?"
- Ask informed questions: "Given that you're at Series A stage, are you optimizing for speed or stability?"
- Connect to case studies: "This reminds me of a project I did for [SIMILAR CLIENT]. They had [SIMILAR PROBLEM] and we solved it by [APPROACH]."

**Impact:** Questions show expertise. Generic questions show laziness.

---

### Handling Objections (If They Arise)
- Budget concerns: "I understand. Based on my research, companies at your stage typically budget [RANGE] for this. Let's discuss phasing options."
- Timeline concerns: "I saw you need this by [DATE]. That's tight but doable if we [APPROACH]."
- Trust concerns: "My methodology is public: [LINK]. You can audit my approach before making a decision."

**Impact:** Preparation enables confident objection handling.

---

## Final Checklist (Right Before Call)

**60 Seconds Before Call Starts:**
- [ ] Notes template open and ready
- [ ] Research notes visible (if needed)
- [ ] Zoom/Meet link clicked, camera/audio working
- [ ] Phone silenced
- [ ] Water nearby
- [ ] Calm, confident mindset
- [ ] Remember: You're the expert. They need you.

**You're ready. Go win this project.**

---

## Questions or Improvements?

As you run more calls:
- Note which research areas provide most value
- Identify patterns (certain industries need different prep)
- Refine your speed (can you do thorough prep in 12 minutes?)
- Share what works with the community

**Remember:** Preparation separates professionals from amateurs. 15-20 minutes of research creates 2-3x higher conversion rates. Always prepare.
