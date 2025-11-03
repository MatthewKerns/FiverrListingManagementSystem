# Scope Identification Guide

**"Is this in scope?" - The decision tree for evaluating change requests**

---

## Purpose

This guide helps you quickly and accurately determine whether a client request is within the original project scope or requires a change order.

**Key Principle:** If it's not explicitly in the SOW deliverables, it's out of scope.

---

## The Simple Test

### Question: Is this in scope?

**Answer in 3 steps:**

**Step 1: Check the SOW deliverables section**
- Is the request explicitly listed? → IN SCOPE
- Is the request NOT listed? → Go to Step 2

**Step 2: Check the scope limits**
- Does request exceed defined limits (file count, hours, LOC)? → OUT OF SCOPE
- Does request fall within limits but not explicitly listed? → Go to Step 3

**Step 3: Apply the "spirit of the agreement" test**
- Is this work necessary to complete the stated deliverable? → IN SCOPE
- Is this additional/bonus/nice-to-have work? → OUT OF SCOPE
- Still unclear? → OUT OF SCOPE (default to change order)

---

## Decision Tree

```
Client makes request
        |
        ↓
Is it explicitly listed in SOW deliverables?
        |
    YES |  NO
        ↓   ↓
   IN SCOPE  Does it exceed defined limits?
        |           |
        |      YES  |  NO
        |        ↓  ↓
        |   OUT OF SCOPE  Is it necessary to complete deliverable?
        |                     |
        |                YES  |  NO
        |                  ↓  ↓
        |             IN SCOPE  OUT OF SCOPE
        |                  |      |
        ↓                  ↓      ↓
    Complete work    Complete work    Send change order
```

---

## Clear Examples by Category

### 1. Code Refactoring (Vibe Cleanup Service)

**Original SOW:**
- Package: Standard ($345)
- Deliverables: Up to 10 files or 2,000 LOC refactored
- Clean Architecture patterns, SOLID principles
- Before/after metrics report, ADRs, onboarding guide

#### Clearly IN SCOPE

**Request:** "Can you add more comments to the refactored files?"
- **Why IN:** Code documentation is part of refactoring deliverable
- **Action:** Complete as part of original work

**Request:** "The metrics report is missing cyclomatic complexity data."
- **Why IN:** Metrics report is explicit deliverable, must be complete
- **Action:** Add missing data (deliverable wasn't complete)

**Request:** "Can you fix this bug in the refactored code?"
- **Why IN:** Bug fixes for delivered work are included
- **Action:** Fix bug, ensure quality standards met

**Request:** "I need one more revision to adjust naming conventions."
- **Why IN:** 2 revision rounds included in Standard package
- **Action:** Complete revision if within revision count

#### Clearly OUT OF SCOPE

**Request:** "Can you also refactor these 3 API client files?"
- **Why OUT:** Exceeds 10-file limit (would be 13 files total)
- **Action:** Send change order for 3 additional files

**Request:** "Can you add error handling to all these functions?"
- **Why OUT:** Error handling not in deliverables, separate feature
- **Action:** Change order for error handling implementation

**Request:** "While you're in there, can you optimize performance?"
- **Why OUT:** Performance optimization not in SOW, different service
- **Action:** Change order or defer to Phase 2

**Request:** "Can you refactor the entire backend? There are 45 files total."
- **Why OUT:** Exceeds scope limits by 4.5x (45 vs 10 files)
- **Action:** New project proposal, not change order

**Request:** "Can you add unit tests to the refactored code?"
- **Why OUT:** Testing not in deliverables (unless explicitly included)
- **Action:** Change order for test coverage

#### Gray Areas (Requires Judgment)

**Request:** "Can you update the imports since you renamed these functions?"
- **Judgment:** Necessary to make code work (IN SCOPE)
- **Reasoning:** Refactoring includes making code functional
- **Action:** Complete as part of refactoring

**Request:** "Can you refactor 2 helper files I forgot to mention initially?"
- **Judgment:** If total still ≤ 10 files → IN SCOPE, else OUT OF SCOPE
- **Reasoning:** Limit is 10 files total, not "10 files plus forgotten ones"
- **Action:** Check total count, change order if exceeds

**Request:** "Can you add JSDoc to the refactored functions?"
- **Judgment:** IN SCOPE if "documentation" is deliverable, else OUT
- **Reasoning:** Inline comments vs formal JSDoc may differ
- **Action:** Check SOW language about documentation type

---

### 2. LLM Cost Optimization Audit (Consulting)

**Original SOW:**
- Package: Standard ($1,495)
- Deliverables: Up to 3 system analyses
- Cost analysis, recommendations report, 2 follow-up calls

#### Clearly IN SCOPE

**Request:** "Can you explain section 3 of the report in more detail?"
- **Why IN:** Clarifying deliverables is normal
- **Action:** Provide explanation via email or call

**Request:** "The second follow-up call needs to be rescheduled."
- **Why IN:** 2 follow-up calls included, scheduling is normal
- **Action:** Reschedule call

**Request:** "Can you add more detail to the cost comparison table?"
- **Why IN:** Report quality improvement within deliverable
- **Action:** Enhance table

#### Clearly OUT OF SCOPE

**Request:** "Can you analyze 2 more systems beyond the original 3?"
- **Why OUT:** Exceeds 3-system limit (would be 5 total)
- **Action:** Change order for 2 additional analyses

**Request:** "Can you implement the optimization recommendations?"
- **Why OUT:** Audit only, implementation is separate service
- **Action:** Implementation project proposal or change order

**Request:** "Can you attend our monthly team meeting for 6 months?"
- **Why OUT:** Ongoing retainer not in scope
- **Action:** Retainer proposal, not change order

**Request:** "Can you provide a third follow-up call?"
- **Why OUT:** Only 2 follow-up calls included
- **Action:** Change order for additional call ($150-200)

#### Gray Areas (Requires Judgment)

**Request:** "Can you review our implementation plan before we execute?"
- **Judgment:** OUT OF SCOPE (review is advisory work beyond audit)
- **Reasoning:** Audit delivers recommendations, review is new engagement
- **Action:** Change order for implementation review

**Request:** "Can you provide sample code for one of the recommendations?"
- **Judgment:** OUT OF SCOPE (implementation work, not analysis)
- **Reasoning:** Audit is analysis only
- **Action:** Change order or defer to implementation phase

---

### 3. Clerk + Convex Auth Setup (Development)

**Original SOW:**
- Package: Premium ($895)
- Deliverables: Complete authentication system, user management UI
- Email/password + OAuth (Google, GitHub)

#### Clearly IN SCOPE

**Request:** "The Google OAuth isn't working, can you fix it?"
- **Why IN:** Bug fix for delivered feature
- **Action:** Debug and fix

**Request:** "Can you add better error messages to the login form?"
- **Why IN:** Quality improvement to delivered UI
- **Action:** Enhance error messaging

#### Clearly OUT OF SCOPE

**Request:** "Can you add LinkedIn and Twitter OAuth too?"
- **Why OUT:** Only Google and GitHub in SOW
- **Action:** Change order for 2 additional OAuth providers

**Request:** "Can you build a password reset flow?"
- **Why OUT:** Not in deliverables (unless explicitly listed)
- **Action:** Change order for password reset feature

**Request:** "Can you add 2FA with SMS verification?"
- **Why OUT:** 2FA not in original scope
- **Action:** Change order or Phase 2

#### Gray Areas (Requires Judgment)

**Request:** "Can you add a 'Remember Me' checkbox?"
- **Judgment:** IN SCOPE (standard auth feature, minimal work)
- **Reasoning:** Basic auth UX improvement, implied in "auth system"
- **Action:** Add as part of original scope (strategic yes)

**Request:** "Can you add role-based access control (RBAC)?"
- **Judgment:** OUT OF SCOPE (significant feature beyond basic auth)
- **Reasoning:** RBAC is enterprise feature, not basic auth
- **Action:** Change order for RBAC implementation

---

## Service-Specific Scope Identifiers

### Code Refactoring Services

**IN SCOPE indicators:**
- Improving existing code within file limit
- Adding documentation/comments
- Renaming for clarity
- Extracting functions for readability
- Applying stated principles (SOLID, DRY)
- Bug fixes in refactored code

**OUT OF SCOPE indicators:**
- Adding new features/functionality
- Exceeding file/LOC limits
- Adding tests (unless explicit)
- Performance optimization (unless explicit)
- Different technology/framework
- Additional files beyond limit

### Consulting/Audit Services

**IN SCOPE indicators:**
- Analysis within system limit
- Report clarifications
- Included follow-up calls
- Recommendation explanations
- Additional report detail

**OUT OF SCOPE indicators:**
- Additional systems beyond limit
- Implementation work
- Ongoing advisory (retainer)
- Extra follow-up calls
- Code reviews (unless explicit)
- Attending meetings beyond agreed

### Development/Integration Services

**IN SCOPE indicators:**
- Bug fixes for delivered features
- Specified integrations
- Documented features
- Quality improvements to deliverables
- Within revision count

**OUT OF SCOPE indicators:**
- Additional integrations
- New features not listed
- Additional platforms/services
- Extended support period
- Major architecture changes
- Performance tuning (unless explicit)

---

## How to Handle Gray Areas

### When Unclear, Use This Framework

**Ask yourself 3 questions:**

1. **Is this work NECESSARY to complete the stated deliverable?**
   - YES → Lean toward IN SCOPE
   - NO → OUT OF SCOPE

2. **Would a reasonable client expect this to be included?**
   - YES → Lean toward IN SCOPE
   - NO → OUT OF SCOPE

3. **Does this add significant time/effort (>30 minutes)?**
   - YES → OUT OF SCOPE (change order)
   - NO → Consider strategic yes (see `when-to-say-yes-no.md`)

**Default position when in doubt: OUT OF SCOPE**

Why? Better to offer a change order and have client say "I thought that was included" than to do free work and set bad precedent.

### Communication for Gray Areas

**Professional script:**
```
"Great question! Let me check the SOW to confirm this is included.
[Review SOW]

Based on our agreement, [deliverable X] included [scope Y]. What you're
asking for is [slightly beyond / related but separate].

I can handle this two ways:
1. Add it as a change order for $[X] and [Y] days
2. Include it in a Phase 2 after we complete the current scope

Which would you prefer?"
```

---

## Red Flags: Client Testing Boundaries

### Warning Signs

**Watch for these patterns:**

**Pattern 1: Incremental Scope Creep**
- "Just one more file"
- "One quick thing while you're in there"
- "This should only take a minute"
- **Response:** Change order for each request

**Pattern 2: Scope Amnesia**
- "I thought this was included"
- "But that's part of refactoring, right?"
- "Isn't this obvious?"
- **Response:** Kindly reference SOW deliverables

**Pattern 3: Guilt Manipulation**
- "Come on, it's so small"
- "Other developers would do this"
- "I'm paying you good money"
- **Response:** Professional boundary enforcement

**Pattern 4: Retroactive Scope Addition**
- "I meant to include this originally"
- "I assumed you knew to do this"
- "The other files need this too"
- **Response:** Change order, sympathetic but firm

### How to Respond

**Template response:**
```
"I completely understand why you'd want [request]. Looking at our SOW from
[date], the scope includes [explicit deliverables]. What you're describing
is [X] which would be additional to that scope.

I'm happy to add this via a change order. It would be approximately [hours/cost]
and extend delivery by [timeline]. Would you like me to send a formal
change order for approval?

Alternatively, I can add this to a Phase 2 scope after we complete the
current deliverables."
```

---

## Scope Reference Checklist

**Before responding to ANY client request, check:**

- [ ] Is this explicitly in the SOW deliverables?
- [ ] Does this exceed defined scope limits? (files, hours, LOC, systems)
- [ ] Is this necessary to complete a stated deliverable?
- [ ] Would this take more than 30 minutes?
- [ ] Is the client testing boundaries with "just one more"?
- [ ] Have I referenced the SOW in my response?
- [ ] If out of scope, have I offered change order or Phase 2?

---

## Common Mistakes to Avoid

### Mistake 1: Assuming Implied Scope

❌ **Wrong thinking:** "Refactoring obviously includes adding tests"

✅ **Correct thinking:** "If tests aren't in the SOW, they're out of scope"

### Mistake 2: Being Too Generous

❌ **Wrong thinking:** "It's only 30 minutes, I'll just do it"

✅ **Correct thinking:** "30 minutes × 10 requests = 5 hours of free work"

### Mistake 3: Unclear SOWs Create Gray Areas

❌ **Poor SOW language:** "Clean up the code"

✅ **Clear SOW language:** "Refactor up to 10 files applying SOLID principles"

**Prevention:** Write clear SOWs (see Stage 6 playbook)

### Mistake 4: Setting Bad Precedent

❌ **Wrong approach:** Say yes once, client expects yes always

✅ **Correct approach:** Consistent boundary enforcement from day one

---

## Real-World Examples

### Example 1: File Count Exceeded

**Client:** "Can you refactor 3 more files? I found some other messy ones."

**SOW:** Standard package, up to 10 files

**Status:** 8 files already refactored

**Decision:**
- 8 existing + 3 requested = 11 files
- Exceeds 10-file limit by 1 file
- **OUT OF SCOPE**

**Response:** "I can add those 3 files via change order. Cost: $105 (3 files × $35/file). Delivery: +1 day. Sound good?"

### Example 2: Feature vs Quality Improvement

**Client:** "Can you add input validation to the auth forms?"

**SOW:** Clerk + Convex auth setup, email/password + OAuth

**Decision:**
- Input validation = new feature (not bug fix)
- Not explicitly in deliverables
- **OUT OF SCOPE** (but could be strategic yes if <30 min)

**Response:** "Input validation isn't in our current scope, but it's important. This would add about 1.5 hours ($52.50). Want me to add it as a change order, or save it for Phase 2?"

### Example 3: Clarification vs New Work

**Client:** "Can you explain how to extend this pattern to other files?"

**SOW:** Code refactoring with developer onboarding guide

**Decision:**
- Explanation = clarification of deliverable
- Onboarding guide should cover this
- **IN SCOPE**

**Response:** "Absolutely! I'll enhance the onboarding guide section on extending patterns. This is part of the original deliverable."

---

## Quick Reference

**Default to IN SCOPE if:**
- ✅ Explicitly listed in SOW
- ✅ Necessary for deliverable to work
- ✅ Bug fix for delivered work
- ✅ Clarification of deliverable
- ✅ Within defined limits
- ✅ Quality improvement to stated deliverable

**Default to OUT OF SCOPE if:**
- ❌ Not explicitly listed in SOW
- ❌ Exceeds defined limits
- ❌ New feature/functionality
- ❌ "While you're at it" request
- ❌ Nice-to-have vs must-have
- ❌ Different service category
- ❌ When in doubt

---

## Next Steps

1. **Review your SOW template** - Is scope clearly defined?
2. **Practice the 3-step test** with past client requests
3. **Customize examples** for your specific services
4. **Reference this guide** before responding to change requests
5. **Track scope questions** to improve future SOWs

---

**Remember:** Clear scope boundaries protect both you and your client. When in doubt, ask rather than assume.
