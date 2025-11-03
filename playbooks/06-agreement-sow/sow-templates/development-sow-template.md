# Statement of Work (SOW)
## Software Development Services

---

**BETWEEN:**

**Developer:**
[YOUR FULL LEGAL NAME OR COMPANY NAME]
[Your Street Address]
[City, State ZIP]
[Email Address]
[Phone Number]

("Developer")

**AND:**

**Client:**
[CLIENT FULL LEGAL NAME OR COMPANY NAME]
[Client Street Address]
[City, State ZIP]
[Email Address]
[Phone Number]

("Client")

---

**SOW Reference:** SOW-[YEAR]-[###]
**Effective Date:** [Date of last signature]
**Proposal Reference:** [Original Proposal Version and Date]
**BRD Reference:** [To be created in Phase 0]

---

## RECITALS

WHEREAS, Client requires custom software development services for [PROJECT NAME];

WHEREAS, Developer has expertise in [TECHNOLOGY STACK] and [DOMAIN];

WHEREAS, the parties negotiated a development proposal dated [DATE] outlining project scope, timeline, and pricing;

NOW, THEREFORE, in consideration of the mutual covenants and agreements contained herein, the parties agree as follows:

---

## 1. PROJECT OVERVIEW

### 1.1 Project Description

Developer shall design, develop, test, and deploy [PROJECT NAME], a [brief description - e.g., "web-based AI coaching application with unified knowledge base and payment processing"].

**Technical Approach:**
- **Frontend:** [TECHNOLOGY - e.g., React, Next.js]
- **Backend:** [TECHNOLOGY - e.g., Node.js, Convex]
- **Database:** [TECHNOLOGY - e.g., Convex, PostgreSQL]
- **Authentication:** [TECHNOLOGY - e.g., Clerk]
- **Hosting:** [PLATFORM - e.g., Vercel, AWS]
- **Key Integrations:** [SERVICES - e.g., Stripe, OpenAI, S3]

**Business Outcomes:**
- [PRIMARY GOAL - e.g., "Launch production-ready SaaS with payment processing"]
- [SECONDARY GOAL - e.g., "Reduce infrastructure costs by 90%"]
- [TERTIARY GOAL - e.g., "Enable customer acquisition at scale"]

### 1.2 Development Model

**Selected Model:** [Model A: Solo / Model B: Full Team / Model C: Adaptive]

**Team Composition:**
- **[YOUR NAME] (Lead Developer):** [X] hours/week
- **[QA ENGINEER NAME] (QA Engineer):** [Y] hours/week [if applicable]
- **[ADDITIONAL TEAM MEMBERS if Model B/C]**

**Timeline:**
- **Core Development:** [X] weeks
- **Paid Buffer Week:** 1 week (see Section 1.4)
- **Total Duration:** [X+1] weeks from Phase 0 kickoff

**On-Time Delivery Incentive:** See Section 3.5

---

## 2. SCOPE OF WORK - PHASED DELIVERY

### 2.1 Phase 0: Architecture & Planning (Week 1)

**Purpose:** Create comprehensive Business Requirements Document (BRD) and technical plan before development begins.

**Activities:**
- Complete technical audit of current state (if applicable)
- Detailed feature specifications with acceptance criteria
- Data architecture design and schema planning
- Integration strategy for third-party services
- Production readiness checklist
- Risk assessment and mitigation plan
- Go/no-go decision point

**Deliverables:**
1. **Business Requirements Document (BRD)**
   - Detailed specifications for all features
   - Acceptance criteria for each feature
   - UI/UX specifications and user flows
   - Serves as contract between business requirements and technical implementation
   - Format: Markdown or PDF, 30-50 pages typical

2. **Technical Specification**
   - System architecture diagrams
   - Database schema and migrations plan
   - API endpoint documentation (planned)
   - Third-party integration specifications
   - Security and compliance requirements

3. **Project Plan**
   - Milestone schedule with dates
   - Risk register with mitigation strategies
   - Communication plan and meeting cadence
   - Success metrics and acceptance criteria

**Acceptance Criteria:**
- Client reviews BRD and provides written approval to proceed
- All technical questions from discovery answered
- Go/no-go decision documented

**Duration:** 1 week (estimated [X] hours Developer time)

**Payment:** 100% of Phase 0 cost due upfront (non-refundable)

**Go/No-Go Decision Point:**
Client may review BRD and elect NOT to proceed with Phase 1. If Client elects not to proceed:
- Phase 0 payment is non-refundable (work completed)
- No further obligations for either party
- Client owns BRD and technical specifications

---

### 2.2 Phase 1: Core System Build (Weeks 2-[X])

**Purpose:** Build foundational infrastructure and core features.

#### Week 2: Infrastructure & Backend Foundation

**Technical Deliverables:**
- CI/CD pipeline setup (GitHub Actions or similar)
- Staging environment deployment
- [Authentication system] setup (signup, login, sessions, roles)
- [Payment integration] setup (checkout, webhooks)
- [Database] schema implementation
- [Storage] integration for documents/files

**Acceptance Criteria:**
- Staging environment accessible and functional
- User can create account and login
- Payment flow processes test transactions successfully
- Database schema matches BRD specifications
- All code committed to repository with documentation

#### Week 3: [MILESTONE NAME - e.g., "Payment System & Knowledge Base"]

**Technical Deliverables:**
- Complete [payment] flows (checkout, success, receipts)
- License activation and feature gating
- Document processing pipeline (upload → extract → embed)
- Vector database setup for semantic search
- User data interconnection layer

**Acceptance Criteria:**
- Customer can complete payment and receive access
- Documents can be uploaded and processed
- Semantic search returns relevant results
- License status correctly gates features

#### Week [X]: [MILESTONE NAME - e.g., "Feature Integration"]

**Technical Deliverables:**
- [Feature 1] implementation connected to knowledge base
- [Feature 2] implementation connected to knowledge base
- [Feature 3] implementation connected to knowledge base
- Cross-module data flow verified
- API endpoints documented

**Acceptance Criteria:**
- All Phase 1 features functional in staging
- Features pass acceptance tests defined in BRD
- No critical bugs blocking Phase 2 work
- Client signs off on Phase 1 completion

**QA Activities (If QA Included):**
- Week 2: Test plan creation based on BRD
- Weeks 3-[X]: [N] hours/week testing in staging environment
- Bug ticket creation and prioritization in [project management tool]
- Regression testing after bug fixes
- Test coverage report delivered

**Duration:** [X] weeks (estimated [Y] hours Dev + [Z] hours QA)

**Payment:**
- 50% at Phase 1 start (before work begins)
- 50% at Phase 1 completion (upon Client sign-off)

---

### 2.3 Phase 2: Production Hardening (Weeks [X]-[Y])

**Purpose:** Security, compliance, performance optimization, and production environment setup.

#### Week [X]: [FOCUS - e.g., "AI Integration & Features"]

**Deliverables:**
- [AI-powered feature 1] with RAG implementation
- [AI-powered feature 2] with conversation history
- Prompt optimization and testing
- Context retrieval accuracy validation

**Acceptance Criteria:**
- AI features generate appropriate, contextually-aware responses
- Performance meets requirements (response time <5 seconds typical)
- Context retrieval pulls correct information from knowledge base

#### Week [Y]: [FOCUS - e.g., "Security & Compliance"]

**Deliverables:**
- Prompt injection protection implemented
- Rate limiting for API endpoints
- GDPR compliance features (data export, deletion)
- API key rotation procedures documented
- Security audit completed (OWASP Top 10 checklist)

**Acceptance Criteria:**
- Security tests pass (no critical vulnerabilities)
- Rate limiting prevents abuse
- GDPR features functional
- Security audit report delivered

#### Week [Z]: [FOCUS - e.g., "Infrastructure & Testing"]

**Deliverables:**
- Production environment setup and configured
- Monitoring and alerting (Sentry, CloudWatch, or similar)
- Load testing ([N] concurrent users)
- Performance optimization
- Documentation updated

**Acceptance Criteria:**
- Production environment operational
- Monitoring detects and alerts on errors
- Load tests meet performance requirements
- All documentation current

**Duration:** [X] weeks (estimated [Y] hours Dev + [Z] hours QA)

**Payment:**
- 50% at Phase 2 start
- 50% at Phase 2 completion (upon Client sign-off)

---

### 2.4 Phase 3: Feature Completion & Launch Prep (Weeks [X]-[Y])

**Purpose:** Final polish, testing, and production launch readiness.

#### Week [X]: Feature Polish

**Deliverables:**
- All [N] features fully integrated and tested
- UI/UX polish based on feedback
- Mobile responsiveness verified
- Accessibility compliance (WCAG 2.1 AA minimum)
- Performance optimization complete

**Acceptance Criteria:**
- All features pass BRD acceptance criteria
- UI polish complete per Client feedback
- Mobile experience tested on iOS and Android
- Performance meets targets (load time, response time)

#### Week [Y]: Launch Preparation

**Deliverables:**
- Final security audit and penetration testing
- Production deployment and smoke testing
- Admin dashboard operational
- User documentation and help content
- Monitoring dashboards configured
- Backup and recovery procedures documented

**Acceptance Criteria:**
- Security audit passes with no critical issues
- Production environment stable
- Admin can manage users and data
- Documentation complete and accurate
- Client signs off on production readiness

**Duration:** [X] weeks (estimated [Y] hours Dev + [Z] hours QA)

**Payment:**
- 50% at Phase 3 start
- 50% at Phase 3 completion (upon Client sign-off and production launch)

---

### 2.5 Buffer Week (Week [FINAL]) - Paid Contingency

**Purpose:** Provide fair compensation for team availability and address any unexpected complexity.

**What Buffer Covers:**
- Unexpected technical complexities discovered during development
- Additional polish and refinement based on testing feedback
- Integration challenges between services
- Final documentation and knowledge transfer
- Any residual issues preventing production launch

**Buffer Week Structure:**

**If buffer IS used:**
- Team works on issues/polish at standard hourly rates
- Hours tracked and billed per Section 3.2 rate schedule
- Addresses unforeseen complexity not apparent in planning
- Ensures quality delivery without cutting corners

**If buffer NOT used (on-time delivery):**
- $[BONUS AMOUNT] per team member as on-time delivery bonus
- Client saves $[BUFFER COST] in unbilled hours
- Team rewarded for efficient, quality delivery
- Everyone wins: Client saves money, team earns bonus

**Payment:**
- 50% at buffer week start (if needed)
- 50% at buffer week end OR converted to bonuses if not used (see Section 3.5)

---

### 2.6 Complete Deliverables Checklist

Upon project completion, Client receives:

**Technical Deliverables:**
- [ ] Source code (full repository access or transfer)
- [ ] Business Requirements Document (BRD)
- [ ] Technical architecture documentation
- [ ] Database schema and migrations
- [ ] API documentation (if applicable)
- [ ] Deployment procedures and runbooks
- [ ] Environment configuration documentation
- [ ] Monitoring and alerting setup

**Infrastructure:**
- [ ] CI/CD pipeline operational
- [ ] Staging environment (Client ownership)
- [ ] Production environment (Client ownership)
- [ ] Monitoring dashboards configured
- [ ] Automated backup systems

**Testing & Quality:**
- [ ] Test suite ([X]% code coverage minimum)
- [ ] QA test plan and results
- [ ] Load testing report
- [ ] Security audit report
- [ ] QA sign-off documentation

**Documentation:**
- [ ] Admin user guide
- [ ] End-user help documentation
- [ ] Developer setup guide (for future developers)
- [ ] Troubleshooting guide
- [ ] Third-party service documentation (API keys, webhooks)

**Knowledge Transfer:**
- [ ] Code walkthrough session (2 hours)
- [ ] Deployment demonstration
- [ ] Admin training session
- [ ] Handoff meeting with Q&A

---

## 3. COMPENSATION AND PAYMENT TERMS

### 3.1 Total Project Investment

**Total Contract Value: $[TOTAL WITH BUFFER]**

This includes all phases, deliverables, and buffer week as described in Section 2.

### 3.2 Cost Breakdown by Phase

| Phase | Duration | Dev Hours | QA Hours | Dev Rate | QA Rate | Subtotal |
|-------|----------|-----------|----------|----------|---------|----------|
| **Phase 0: Planning** | Week 1 | [X] | 0 | $[RATE]/hr | - | $[COST] |
| **Phase 1: Core Build** | Weeks 2-[X] | [Y] | [Z] | $[RATE]/hr | $[RATE]/hr | $[COST] |
| **Phase 2: Production** | Weeks [X]-[Y] | [Y] | [Z] | $[RATE]/hr | $[RATE]/hr | $[COST] |
| **Phase 3: Polish** | Weeks [X]-[Y] | [Y] | [Z] | $[RATE]/hr | $[RATE]/hr | $[COST] |
| **Buffer Week** | Week [FINAL] | [X] | [Y] | $[RATE]/hr | $[RATE]/hr | $[COST] |
| **TOTAL** | **[X] weeks** | **[TOTAL]** | **[TOTAL]** | - | - | **$[TOTAL]** |

### 3.3 Payment Schedule (Phase-Based)

| Payment # | Timing | Description | Amount |
|-----------|--------|-------------|--------|
| 1 | Week 1 start | Phase 0 (100%) - Reserves engagement | $[COST] |
| 2 | Week 2 start | Phase 1 (50%) - Core build begins | $[COST] |
| 3 | Week [X] end | Phase 1 (50%) - Core build complete | $[COST] |
| 4 | Week [Y] start | Phase 2 (50%) - Production hardening begins | $[COST] |
| 5 | Week [Z] end | Phase 2 (50%) - Production hardening complete | $[COST] |
| 6 | Week [W] start | Phase 3 (50%) - Launch prep begins | $[COST] |
| 7 | Week [V] end | Phase 3 (50%) - Launch complete | $[COST] |
| 8 | Week [FINAL] start | Buffer (50%) - If needed | $[COST] |
| 9 | Week [FINAL] end | Buffer (50%) or Bonuses - If used/not used | $[COST] or bonuses |

**Note:** If project completes on-time without using buffer week, final payment is adjusted per Section 3.5.

### 3.4 Payment Terms

- **Due Date:** Within 7 calendar days of invoice date
- **Methods Accepted:**
  - Bank transfer (ACH) - Preferred, no fees
  - Credit card via Stripe - 3% processing fee added
  - PayPal - 3.5% processing fee added
- **Currency:** United States Dollars (USD)
- **Late Payment:** 1.5% interest per month (18% APR) on overdue amounts
- **Work Stoppage:** Developer may pause all work if payment >14 days overdue until account brought current
- **Collections:** Client responsible for all collection costs including attorney's fees

### 3.5 On-Time Delivery Incentive

If project completes without using buffer week (all deliverables accepted by end of Week [X] instead of Week [X+1]):

**Calculation:**
- Remove buffer week costs: -$[BUFFER COST]
- Add on-time delivery bonuses: +$[BONUS × N PEOPLE] ($[BONUS] per team member)
- **Client's final adjusted cost:** $[ADJUSTED TOTAL]
- **Client savings:** $[SAVINGS]

**Example (if 2-person team):**
- Original total: $35,950
- Buffer week cost: $4,100
- Bonuses (2 × $1,000): $2,000
- Final cost: $33,850 (Client saves $2,100)

This aligns everyone's incentives: Client saves money, team earns bonuses, quality work delivered efficiently.

---

## 4. CHANGE ORDER PROCESS (CRITICAL)

### 4.1 Definition of Scope Change

A "Change" or "Scope Change" means any request for work not explicitly defined in the approved Business Requirements Document (BRD) created in Phase 0, including but not limited to:

- Additional features not in BRD
- Modifications to features beyond BRD specifications
- Additional integrations not specified
- Changes to technical architecture
- Additional platforms (e.g., mobile apps if not in scope)
- Extended timeline at Client request
- Additional rounds of revisions beyond those included
- Work on infrastructure not specified (e.g., additional environments)

**Important:** The BRD is the definitive scope document. Any work not explicitly documented in the BRD requires a change order.

### 4.2 Change Request Procedure

All scope changes require written change order approval BEFORE work begins:

1. **Client submits written change request** via email or project management tool describing:
   - What is being requested
   - Why it's needed
   - Urgency/priority
   - Preferred timeline

2. **Developer provides impact analysis** within 2 business days:
   - Whether change is in-scope (already in BRD) or out-of-scope
   - If out-of-scope: Additional hours required
   - Cost calculation at rates specified in Section 4.3
   - Timeline impact (delays to current phase or overall completion)
   - Technical dependencies or risks

3. **Formal change order created** (see Exhibit A for template):
   - Original scope reference (BRD section)
   - Detailed description of change
   - Pricing breakdown
   - Timeline adjustment
   - Updated total contract value
   - Approval signature blocks

4. **Client approves change order in writing**:
   - Email confirmation, OR
   - Signed change order document
   - Approval must be explicit and unconditional

5. **Work proceeds only after written approval**:
   - Change order incorporated into project plan
   - Timeline updated
   - Payment schedule adjusted if needed

### 4.3 Change Order Pricing

**Hourly Rates for Additional Work:**
- Lead Developer: $[RATE]/hour
- Junior Developer (if applicable): $[RATE]/hour
- QA Engineer: $[RATE]/hour

**Change Order Processing Fee:** $[FEE AMOUNT] per change request

This processing fee covers:
- Impact analysis time
- Documentation creation
- Project plan updates
- Communication overhead

**Minimum billable increment:** 1 hour per role

### 4.4 Example Change Order

```
CHANGE ORDER #1
SOW Reference: SOW-2025-001
BRD Reference: BRD-2025-001, Section 3.2 (User Authentication)

ORIGINAL SCOPE (per BRD):
User authentication with email/password only

REQUESTED CHANGE:
Add OAuth authentication (Google, GitHub, LinkedIn)

IMPACT ANALYSIS:

Development Hours Required:
- OAuth integration: 6 hours (Lead Developer)
- Testing: 2 hours (Lead Developer)
- QA testing: 2 hours (QA Engineer)

Cost Calculation:
- Lead Developer: 8 hours × $150/hr = $1,200
- QA Engineer: 2 hours × $60/hr = $120
- Processing Fee: $150
- Total Change Cost: $1,470

Timeline Impact:
- Original Phase 2 completion: March 15, 2025
- Revised Phase 2 completion: March 18, 2025
- Overall project delay: 3 days

Updated Contract Value:
- Original total: $35,950
- This change: $1,470
- New total: $37,420

CLIENT APPROVAL:

I approve this change order and understand it increases the contract
value by $1,470 and extends the timeline by 3 days.

Client Signature: _____________________ Date: __________

DEVELOPER ACKNOWLEDGMENT:

Developer Signature: ___________________ Date: __________
```

### 4.5 Accumulated Change Impact

If multiple change orders accumulate:
- Developer may require interim payment before proceeding
- Timeline impacts compound (5 changes × 3 days each = 15 days total delay)
- Developer reserves right to re-scope project if changes exceed 20% of original scope

### 4.6 Work Without Approved Change Order

**Any work performed without an approved change order is:**
- Performed at Developer's sole discretion (not Client-requested)
- NOT billable to Client
- Does NOT extend timeline or modify scope
- Provided as goodwill gesture only

**No surprises policy:** All scope changes must be documented and approved in writing before work begins. This protects both parties from misunderstandings.

---

## 5. CLIENT RESPONSIBILITIES

### 5.1 Information and Access

Client shall provide Developer with:

**Phase 0 (Planning):**
- Complete responses to questionnaires within 48 hours
- Access to any existing systems, code, or documentation within 3 business days
- Availability for discovery meetings as scheduled
- Clarifications on requirements within 24 hours when requested

**Phase 1-3 (Development):**
- Timely access to third-party services (API keys, admin panels)
- Test accounts for integrations requiring authentication
- Content, copy, images, or other assets within 48 hours of request
- Feedback on deliverables within 5 business days
- Approval decisions within 3 business days

**Throughout Project:**
- Single point of contact designated for all communications
- Availability for scheduled demos and check-ins
- Responses to blocking questions within 24 business hours

### 5.2 Timely Feedback and Approvals

Client agrees to:
- Review deliverables promptly per timeline in Section 2
- Provide consolidated feedback (not piecemeal from multiple stakeholders)
- Approve or reject with specific reasons within stated timeframes
- Not withhold approval unreasonably

**Deemed Approval:** If Client does not respond within 10 business days of deliverable submission, deliverable is deemed accepted.

### 5.3 Consequences of Delayed Responsibilities

If Client fails to meet responsibilities above:
- **Timeline delays:** Delivery dates adjusted day-for-day for Client-caused delays
- **Extended engagement:** If delays exceed 2 weeks cumulative, Developer may charge $[RATE]/week holding fee
- **Project suspension:** Developer may suspend work until Client obligations met
- **Termination:** Developer may terminate per Section 8.3 if delays exceed 30 days

**Developer is not responsible for missed deadlines caused by Client delays.**

---

## 6. INTELLECTUAL PROPERTY

### 6.1 Work Product Ownership

Upon receipt of **final payment** (last payment in Section 3.3), all intellectual property rights in custom-developed deliverables shall transfer to Client, including:
- Source code written specifically for this project
- Database schemas and migrations
- API specifications
- Custom design assets
- Documentation created for this project

**Transfer is contingent on payment.** If final payment not received, ownership does NOT transfer.

### 6.2 Pre-Existing Components and Tools

Developer retains all rights to:
- Pre-existing code libraries, frameworks, and components
- Reusable utilities and helper functions
- General methodologies and processes
- Development tools and environments
- Knowledge and experience gained

**Client receives:** Non-exclusive, perpetual, worldwide license to use pre-existing components as integrated into the deliverables for Client's internal business purposes.

### 6.3 Open Source Software

Project may include open source software (OSS) subject to third-party licenses:
- Developer will use OSS with permissive licenses (MIT, Apache, BSD)
- Client must comply with OSS license terms
- Developer will document OSS dependencies

Developer will NOT use copyleft licenses (GPL, AGPL) without Client's written approval.

### 6.4 Restrictions on Developer

Developer agrees:
- Not to reuse Client's proprietary business logic in other projects
- Not to develop competing software using Client's trade secrets
- To keep Client's confidential information confidential per Section 7

### 6.5 Retention of Rights if Payment Fails

If Client fails to make final payment within 30 days of invoice:
- ALL intellectual property rights remain with Developer
- Client must immediately cease use of all deliverables
- Developer may resell or repurpose work product
- Client's license to pre-existing components terminates

---

## 7. CONFIDENTIALITY AND DATA PROTECTION

### 7.1 Mutual Confidentiality

Both parties agree to protect confidential information disclosed during this engagement:

**Client Confidential Information:**
- Business strategies, plans, and financial information
- Customer data and user information
- Trade secrets and proprietary processes
- Systems, architectures, and technical infrastructure
- Any information marked "Confidential" or reasonably understood to be confidential

**Developer Confidential Information:**
- Proprietary code and methodologies not part of deliverables
- Pricing and business terms (except as needed for accounting/legal)
- Technical approaches and trade secrets

### 7.2 Duration of Confidentiality

Confidentiality obligations survive for **2 years** after project completion or termination.

### 7.3 Exceptions

Confidentiality does not apply to information that:
- Is or becomes publicly available through no breach
- Was already known to receiving party before disclosure
- Is independently developed without using confidential information
- Must be disclosed by law or court order (with notice to disclosing party if legally permitted)
- Is approved for disclosure in writing by disclosing party

### 7.4 Data Protection (GDPR, CCPA)

If project involves personal data of EU or California residents:

**Developer agrees to:**
- Process personal data only as instructed by Client
- Implement appropriate security measures
- Not transfer personal data outside approved jurisdictions without safeguards
- Notify Client of any data breach within 48 hours
- Delete or return personal data upon project completion or termination

**Client warrants:**
- Client has lawful basis to collect and process personal data
- Client has obtained necessary consents from data subjects
- Client will handle all data subject rights requests (access, deletion, etc.)

**Developer is a data processor, Client is data controller** for purposes of GDPR.

---

## 8. WARRANTIES, DISCLAIMERS, AND LIMITATIONS

### 8.1 Developer Warranties

Developer warrants that:

1. **Professional Standards:** Services performed in professional, workmanlike manner consistent with industry standards

2. **Original Work:** Custom code will be Developer's original work (except pre-existing components and OSS)

3. **Authority:** Developer has authority to enter this agreement and grant rights specified

4. **Functionality:** Deliverables will substantially conform to BRD specifications

5. **No Infringement:** Custom work will not knowingly infringe third-party intellectual property rights

### 8.2 Warranty Period and Remedies

**Warranty Duration:** 30 days from final delivery (production launch date)

**Warranty Coverage:**
- Defects: Bugs that prevent features from working as specified in BRD
- Critical errors: System crashes, data loss, security vulnerabilities

**Warranty Remedies:**
- Developer will correct defects at no charge within reasonable time
- If defect cannot be corrected, Client may request partial refund (pro-rata for defective feature)

**Warranty Does NOT Cover:**
- Issues caused by Client modifications to code
- Problems from third-party services or APIs
- Issues from Client's hosting environment
- Feature requests or enhancements (require change order)
- Performance issues from higher-than-expected load (unless BRD specified load requirements)

### 8.3 Disclaimer of Other Warranties

**EXCEPT AS EXPLICITLY STATED IN SECTION 8.1, DEVELOPER PROVIDES ALL SERVICES AND DELIVERABLES "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.**

**DEVELOPER DOES NOT WARRANT OR GUARANTEE:**
- Specific business outcomes (revenue, user adoption, cost savings)
- Uninterrupted or error-free operation (all software has bugs)
- Compatibility with future third-party service changes
- Performance under all possible conditions
- That software will meet Client's unstated expectations

### 8.4 Limitation of Liability

**DEVELOPER'S TOTAL LIABILITY UNDER THIS AGREEMENT, WHETHER IN CONTRACT, TORT, OR OTHERWISE, SHALL NOT EXCEED THE TOTAL FEES PAID BY CLIENT UNDER THIS SOW.**

**DEVELOPER SHALL NOT BE LIABLE FOR:**
- Consequential, indirect, incidental, special, exemplary, or punitive damages
- Lost profits, revenue, savings, or business opportunities
- Business interruption or loss of business information
- Cost of substitute services or technology
- Loss of data or corruption of data (Client responsible for backups)
- Third-party claims or demands
- Damages arising from Client's use or misuse of deliverables

**These limitations apply even if:**
- Developer has been advised of possibility of such damages
- Limited remedy fails of its essential purpose
- Damages were foreseeable

### 8.5 Client's Sole Remedy

For any breach of warranty or other claim, Client's sole and exclusive remedy is:
- Correction of deficient deliverables within reasonable time, OR
- If correction not possible or fails: Partial refund of fees paid for deficient deliverables (at Developer's option)

### 8.6 Allocation of Risk

The pricing in Section 3 reflects this allocation of risk. The limitations and exclusions in this Section 8 are fundamental elements of the basis of the bargain between parties. Developer would not be able to provide services at this price without these limitations.

---

## 9. TERM, TERMINATION, AND SUSPENSION

### 9.1 Term

This SOW begins on Effective Date and continues until:
- All deliverables completed and accepted, AND
- Final payment received, OR
- Earlier termination per Sections 9.2 or 9.3

**Estimated Completion Date:** [DATE - X weeks from kickoff]

### 9.2 Termination for Convenience

Either party may terminate this SOW for any reason with **14 calendar days written notice**.

**Upon termination by Client:**
- Client pays for all work completed through termination date on pro-rata basis per Section 3.2 rates
- Phase 0 deposit is **non-refundable** (work completed)
- Any milestone payments already made are non-refundable (work completed)
- Developer delivers all work-in-progress in current state
- IP ownership transfers only for fully paid work

**Example Scenario:**
- Client terminates during Phase 2 (Week 6)
- Payments made: Phase 0 ($3,600) + Phase 1 full ($12,400) + Phase 2 start ($6,235) = $22,235
- Work completed equals payments made
- No refund due
- Client receives Phase 0 BRD, Phase 1 deliverables, and Phase 2 work-in-progress
- Phase 3 work not started, no obligation to complete

**Upon termination by Developer:**
- Client pays for work completed through notice period
- Developer delivers all completed work
- Any advance payments for uncompleted work refunded on pro-rata basis
- IP ownership transfers for paid work

### 9.3 Termination for Cause

Either party may terminate immediately for material breach if:
- Breaching party fails to cure within **10 calendar days** of written notice specifying breach, AND
- Breach is curable

**Material breaches include:**

**By Client:**
- Non-payment beyond 30 days of due date
- Failure to provide access, information, or approvals causing >2 week delay
- Breach of confidentiality (Section 7)
- Misrepresentation of authority to enter agreement

**By Developer:**
- Abandonment of project (no communication for >10 days without cause)
- Gross negligence or willful misconduct
- Breach of confidentiality (Section 7)
- Unauthorized disclosure of Client's confidential information

**Upon termination for cause:**
- Non-breaching party may pursue remedies under Section 10
- Breaching party liable for damages caused by breach
- Developer entitled to payment for work completed prior to breach (if Client breach)
- Client may withhold payment pending cure (if Developer breach)

### 9.4 Suspension of Work

Developer may suspend all work immediately upon written notice if:
- Any payment is more than 14 days overdue
- Client fails to provide critical information or access causing work stoppage
- Client breaches other material term

**Suspension does NOT terminate SOW:**
- Timeline extended day-for-day during suspension
- Work resumes when condition remedied
- If suspension exceeds 30 days, either party may terminate per Section 9.3

---

## 10. INDEPENDENT CONTRACTOR RELATIONSHIP

### 10.1 Status

Developer is an independent contractor, not an employee, agent, joint venturer, or partner of Client.

**Developer is responsible for:**
- All federal, state, and local taxes (income, self-employment, sales)
- Own insurance (professional liability, health, disability)
- Own equipment, software licenses, and workspace
- Compliance with applicable laws and regulations
- Own business expenses

**Client will NOT:**
- Withhold taxes from payments
- Provide benefits (health insurance, retirement, vacation)
- Supervise Developer's methods (only approve deliverables)
- Provide equipment or workspace

### 10.2 No Authority to Bind

Developer has no authority to:
- Bind Client to any contract or obligation
- Make representations or warranties on Client's behalf
- Incur expenses chargeable to Client without prior written approval
- Hire or supervise Client's employees

### 10.3 Subcontractors

Developer may engage subcontractors to perform specific tasks (e.g., QA Engineer), provided:
- Developer remains fully responsible for all deliverables
- Subcontractors sign confidentiality agreements
- Client is notified of subcontractor engagement
- Developer liable for subcontractor performance

---

## 11. DISPUTE RESOLUTION AND LEGAL PROVISIONS

### 11.1 Governing Law

This SOW shall be governed by and construed in accordance with the laws of the **State of [YOUR STATE]**, without regard to conflict of law provisions.

### 11.2 Mediation (Required First Step)

Before initiating litigation or arbitration, parties agree to attempt resolution through mediation:

**Process:**
1. Either party may demand mediation by written notice
2. Mediator selected by mutual agreement within 10 days
3. If no agreement, mediator appointed by [LOCAL MEDIATION SERVICE - e.g., JAMS, AAA]
4. Mediation conducted within 30 days of demand
5. Each party pays own costs; mediator fees split equally
6. Mediation conducted in [YOUR CITY, STATE]

**Good Faith:** Parties agree to participate in mediation in good faith with decision-makers present.

### 11.3 Litigation

If mediation fails to resolve dispute within 45 days:

**Exclusive Venue:** State or federal courts located in [YOUR COUNTY, YOUR STATE]

**Attorney's Fees:** Prevailing party entitled to recover reasonable attorney's fees and costs

**Each party is responsible for own discovery costs** (depositions, experts, document production)

### 11.4 Continued Performance During Dispute

Unless SOW is terminated, parties shall continue performing their respective obligations during dispute resolution, except:
- Developer may suspend work if payment dispute and payment overdue
- Client may withhold disputed amount pending resolution (but must pay undisputed amounts)

### 11.5 Injunctive Relief

Either party may seek injunctive relief for:
- Breach of confidentiality (Section 7)
- Unauthorized use of intellectual property
- Other irreparable harm situations

No mediation required before seeking injunctive relief if immediate harm is threatened.

---

## 12. GENERAL PROVISIONS

### 12.1 Entire Agreement

This SOW, including all exhibits and referenced documents (BRD when created), constitutes the entire agreement between parties regarding the subject matter and supersedes all prior proposals, negotiations, communications, and understandings, whether written or oral.

**This SOW supersedes:**
- Proposal dated [DATE] (incorporated by reference for scope understanding only)
- All prior email communications
- All verbal discussions or agreements

**Order of precedence if conflict:**
1. Signed change orders
2. This SOW
3. Business Requirements Document (BRD)
4. Original proposal (for context only)

### 12.2 Amendments and Modifications

No amendment, modification, or waiver of any provision of this SOW is effective unless:
- Made in writing
- Signed by authorized representatives of both parties
- Explicitly references this SOW by reference number

**Change orders per Section 4 are amendments limited to scope, pricing, and timeline.**

### 12.3 Severability

If any provision of this SOW is held invalid, illegal, or unenforceable:
- Remaining provisions remain in full force and effect
- Invalid provision shall be modified to minimum extent necessary to make enforceable
- If modification is not possible, invalid provision shall be severed
- Parties shall negotiate in good faith to replace severed provision with enforceable equivalent

### 12.4 Waiver

No waiver of any provision is effective unless in writing and signed by waiving party.

**Failure to enforce does not constitute waiver:**
- Waiver of one breach does not waive subsequent breaches
- Delay in enforcement does not waive right to enforce later
- Single or partial exercise of right does not preclude further exercise

### 12.5 Force Majeure

Neither party shall be liable for delays or failures to perform due to circumstances beyond reasonable control, including but not limited to:
- Acts of God (natural disasters, severe weather, earthquakes, floods, fires)
- War, terrorism, civil unrest, or riot
- Government actions (laws, orders, regulations, embargoes)
- Strikes or labor disputes (not involving party's own employees)
- Pandemics, epidemics, or public health emergencies
- Internet outages affecting large geographic areas
- Failures of third-party cloud services affecting multiple customers

**Requirements:**
- **Prompt notice:** Affected party must notify other within 3 days
- **Mitigation:** Affected party must use reasonable efforts to mitigate impact
- **Resume performance:** As soon as reasonably possible after event ends

**Extended force majeure:** If delay exceeds 30 consecutive days, either party may terminate without penalty.

**Not force majeure:**
- Economic hardship or increased costs
- Changes in party's financial condition
- Failure to obtain permits or licenses (party's responsibility)
- Labor disputes involving party's own employees
- Failure to pay subcontractors or vendors

### 12.6 Assignment and Delegation

**Client:** May not assign this SOW without Developer's written consent

**Developer:** May not assign this SOW without Client's written consent, EXCEPT:
- Developer may subcontract specific tasks while remaining responsible for deliverables
- Developer may assign to successor entity in merger, acquisition, or sale of business

**Prohibited assignment is void** and constitutes material breach.

### 12.7 Notices

All notices, demands, or communications under this SOW must be:
- In writing
- Sent to addresses specified below
- Delivered by email (with read receipt), certified mail (return receipt), or commercial courier

**To Client:**
[Client Legal Name]
Attn: [Contact Name and Title]
[Address]
[Email]

**To Developer:**
[Developer Legal Name]
Attn: [Your Name]
[Address]
[Email]

**Notices are effective upon:**
- Email: 24 hours after sending (if no delivery failure)
- Certified mail: Upon delivery confirmation
- Courier: Upon delivery confirmation

**Either party may change notice address** by written notice per this section.

### 12.8 Survival of Terms

The following provisions survive termination or expiration of this SOW:
- Section 3 (Payment) - for unpaid amounts
- Section 4 (Change Orders) - for approved changes
- Section 6 (IP) - ownership provisions
- Section 7 (Confidentiality) - for 2 years
- Section 8 (Warranties, Disclaimers, Limitations) - as specified
- Section 10 (Independent Contractor) - tax obligations
- Section 11 (Dispute Resolution) - for any disputes
- Section 12.8 (Survival) - by definition

### 12.9 Counterparts and Electronic Signatures

This SOW may be executed in counterparts, each deemed an original, all together constituting one agreement.

**Electronic signatures** (DocuSign, Adobe Sign, etc.) are valid and binding as original ink signatures.

### 12.10 Interpretation

- **Headings** are for convenience only and do not affect interpretation
- **Singular includes plural** and vice versa unless context requires otherwise
- **Including** means "including but not limited to"
- **Days** means calendar days unless "business days" specified
- **Business days** means Monday-Friday excluding federal holidays

---

## 13. SIGNATURES

By signing below, the parties agree to be bound by all terms and conditions of this Statement of Work.

**CLIENT:**

Signature: ___________________________________________

Printed Name: ___________________________________________

Title: ___________________________________________

Date: ___________________________________________


**DEVELOPER:**

Signature: ___________________________________________

Printed Name: ___________________________________________

Title: ___________________________________________

Date: ___________________________________________

---

**SOW Reference:** SOW-[YEAR]-[###]
**Effective Date:** [Date of last signature above]
**Version:** 1.0
**Total Pages:** [X]

---

## EXHIBIT A: CHANGE ORDER TEMPLATE (Attached for Reference)

[See separate document or use template in Section 4.4]

---

**END OF STATEMENT OF WORK**
