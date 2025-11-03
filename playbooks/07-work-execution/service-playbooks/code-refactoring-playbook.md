# Code Refactoring Service - Work Execution Playbook

**Service:** Vibe Code Cleanup (P0 Development)
**Listing:** Code Refactoring - Enterprise-Grade Patterns
**Reference:** `playbooks/07-work-execution/service-playbooks/code-refactoring/FRAMEWORK.md`

---

## Service Overview

### Packages & Scope

**Basic Package: $145 / 2 days**
- Up to 3 files OR 500 lines refactored (whichever limit first)
- SOLID principles implementation
- Inline code documentation
- Before/after metrics report
- 1 revision round

**Standard Package: $345 / 3 days** (MOST POPULAR)
- Up to 10 files OR 2,000 lines refactored
- Clean Architecture patterns
- SOLID + DRY principles
- Comprehensive documentation
- Before/after metrics report
- Architecture Decision Records (ADRs)
- Developer onboarding guide
- 2 revision rounds

**Premium Package: $695 / 5 days**
- Up to 20 files OR 5,000 lines refactored
- Full Clean Architecture implementation
- Domain-driven design patterns
- Complete documentation suite
- Detailed metrics & ROI analysis
- Architecture decision records
- Team knowledge transfer session
- Future roadmap recommendations
- Best practices guide integration
- 3 revision rounds

### Key Differentiators

1. **Best-Practices Repository Integration**
   - Public methodology: @matthewkerns/software-development-best-practices-guide
   - Client can audit approach before buying
   - Transparency builds trust

2. **Measurable Results**
   - Before/after complexity metrics
   - Cyclomatic complexity reduction documented
   - 3x development velocity increase (typical)

3. **Enterprise Documentation**
   - Not just clean code - architectural transformation
   - ADRs explain WHY decisions were made
   - Developer onboarding guide for team

---

## Day-by-Day Execution: Standard Package (3 Days)

This is the most popular package. Use this as template and adjust for Basic (compress to 2 days) or Premium (expand to 5 days).

### Pre-Work (Before Day 1)

**Access & Setup:**
- [ ] Repository access granted (GitHub, GitLab, Bitbucket)
- [ ] Read-only access sufficient (will deliver via PR)
- [ ] Clone repository locally
- [ ] Confirm technology stack matches your expertise
- [ ] Install dependencies and verify build works
- [ ] Run existing tests (baseline)

**Initial Assessment:**
- [ ] Read entire codebase (not just target files)
- [ ] Identify 10 highest-priority files for refactoring
- [ ] Run complexity analysis tools
  - JavaScript: `npx eslint . --ext .js,.jsx,.ts,.tsx`
  - Python: `radon cc . -a`
  - General: Use SonarQube or CodeClimate
- [ ] Document baseline metrics (save for before/after)

**Client Communication:**
- [ ] Send kickoff email confirming start date
- [ ] Clarify any ambiguities in scope
- [ ] Set communication expectations (daily updates)

---

### Day 1: Analysis & Planning (6-7 hours)

**Morning (3-4 hours): Comprehensive Analysis**

**Task 1: Measure Baseline Metrics** (1 hour)
```bash
# JavaScript/TypeScript
npx eslint . --format json > baseline-lint.json
npx complexity-report src/ -o json > baseline-complexity.json

# Python
radon cc . -a -j > baseline-complexity.json
radon mi . -j > baseline-maintainability.json

# Lines of code
cloc src/ > baseline-loc.txt
```

**Save metrics in spreadsheet:**
| Metric | Baseline | Target | Notes |
|--------|----------|--------|-------|
| Cyclomatic Complexity (avg) | [measure] | <10 | Per function |
| Functions >20 lines | [count] | <5 | Aim for small functions |
| Code duplication % | [measure] | <3% | DRY principle |
| Linting errors | [count] | -80% | Major reduction |
| Test coverage | [%] | +10% | If adding tests |

**Task 2: Identify Code Smells** (1.5 hours)

Use checklist from best-practices-guide:

**Critical Smells (Must Fix):**
- [ ] Long methods (>50 lines) - [Count: __]
- [ ] Large classes (>500 lines) - [Count: __]
- [ ] Long parameter lists (>4 params) - [Count: __]
- [ ] Duplicate code (copy-paste) - [Count: __]
- [ ] Dead code (unused functions) - [Count: __]
- [ ] Magic numbers (unexplained constants) - [Count: __]
- [ ] Nested conditionals (>3 levels) - [Count: __]

**High-Priority Smells:**
- [ ] Feature envy (method uses another class's data more than own)
- [ ] Data clumps (same variables appearing together)
- [ ] Primitive obsession (should be objects)
- [ ] Switch statements (could be polymorphism)
- [ ] Speculative generality (code for future that never comes)

**Task 3: Prioritize Files for Refactoring** (1 hour)

Create prioritization matrix:

| File | Complexity | Importance | Change Frequency | Priority Score |
|------|------------|-----------|------------------|----------------|
| UserService.js | 45 | High | 8x/month | 9/10 |
| OrderProcessor.js | 38 | High | 12x/month | 10/10 |
| PaymentGateway.js | 32 | Critical | 3x/month | 8/10 |
| [Continue for top 20 files] |

**Priority Formula:** `(Complexity × 2) + (Importance × 3) + (Change Frequency × 1)`

**Select top 10 files** that fit within 2,000 LOC limit.

**Afternoon (3 hours): Refactoring Plan & Architecture**

**Task 4: Create Refactoring Plan** (1.5 hours)

Document in `ADR-001-refactoring-strategy.md`:

```markdown
# ADR 001: Refactoring Strategy for [Client Project]

## Context
Current codebase has high complexity (avg cyclomatic complexity: 18)
and frequent bugs in order processing logic. Client reports 2x slower
feature development than 6 months ago.

## Decision
Refactor 10 highest-priority files using SOLID principles and extract
reusable components.

## Files to Refactor (Priority Order)
1. OrderProcessor.js (945 lines, complexity 45) → Extract order
   validation, payment processing, and notification logic
2. UserService.js (723 lines, complexity 38) → Separate concerns:
   UserRepository, UserValidator, EmailService
3. [Continue for all 10 files]

## Refactoring Patterns Applied
- **Extract Function:** Long methods (>20 lines) → smaller functions
- **Extract Class:** God classes → focused classes (SRP)
- **Replace Conditional with Polymorphism:** Switch statements on type
- **Introduce Parameter Object:** Functions with 4+ parameters
- **Dependency Injection:** Remove hard-coded dependencies

## Expected Outcomes
- Cyclomatic complexity: 18 → <10 (45% reduction)
- Lines per function: 35 → <20
- Code duplication: 8% → <3%
- Test coverage: 45% → 60% (adding missing tests)
- Development velocity: 2x improvement (based on reduced complexity)

## Risks
- Risk: Breaking existing functionality
  Mitigation: Run tests after every change, commit frequently
- Risk: Team unfamiliar with new patterns
  Mitigation: Developer onboarding guide + inline comments
```

**Task 5: Set Up Testing Safety Net** (1 hour)

If test coverage <50%, add characterization tests:

```javascript
// characterization-tests.spec.js
// Tests current behavior (even if wrong) to prevent regressions

describe('OrderProcessor (current behavior)', () => {
  it('calculates total with shipping', () => {
    const order = { items: [...], subtotal: 100 };
    const result = processOrder(order);
    expect(result.total).toBe(110); // Current behavior (even if wrong)
  });

  // Add tests for all critical paths
});
```

**Goal:** 70%+ coverage before refactoring.

**Task 6: Client Status Update #1** (30 minutes)

Send first status update:

```markdown
Subject: Code Refactoring - Day 1 Complete (Analysis)

Hi [Client],

Great progress today! Here's where we stand:

✅ COMPLETED TODAY:
- Full codebase analysis
- Complexity metrics measured (baseline documented)
- Identified 10 highest-priority files for refactoring
- Created refactoring strategy (ADR-001)
- Added safety tests (coverage now 72%, was 45%)

📊 KEY FINDINGS:
- Average cyclomatic complexity: 18 (target: <10)
- 23 functions over 50 lines (will extract to smaller functions)
- 8% code duplication (will apply DRY principle)
- Missing tests added to prevent regressions

📅 TOMORROW (Day 2):
- Refactor files 1-7 (core order processing logic)
- Apply SOLID principles throughout
- Run tests continuously (ensure no breakage)
- Mid-project check-in with progress screenshots

🎯 ON TRACK: Delivery remains on schedule for [Date].

Questions? Let me know!

Best,
[Your Name]

---
Attached: baseline-metrics.pdf
```

---

### Day 2: Core Refactoring (7-8 hours)

**Morning (4 hours): Files 1-4 Refactoring**

**Refactoring Workflow (Per File):**

1. **Read entire file** (understand before changing)
2. **Run tests** (ensure all green)
3. **Extract functions** (long methods → small functions)
4. **Apply SOLID** (Single Responsibility Principle first)
5. **Run tests again** (must stay green)
6. **Commit** (small, working increments)
7. **Repeat** for next file

**Example: Refactoring OrderProcessor.js**

**BEFORE:**
```javascript
// OrderProcessor.js (945 lines, complexity 45)
class OrderProcessor {
  processOrder(order) {
    // Validate (80 lines of validation logic)
    if (!order.items || order.items.length === 0) {
      throw new Error("No items");
    }
    if (order.total < 0) {
      throw new Error("Negative total");
    }
    // ... 75 more lines

    // Calculate shipping (60 lines)
    let shipping = 0;
    if (order.total < 50) shipping = 10;
    // ... 55 more lines

    // Process payment (120 lines)
    const paymentResult = await stripe.charges.create({...});
    // ... 115 more lines

    // Send emails (90 lines)
    await sendgrid.send({...});
    // ... 85 more lines

    // Update inventory (110 lines)
    // ... inventory logic

    return order;
  }
}
```

**AFTER:**
```javascript
// OrderProcessor.js (145 lines, complexity 8)
class OrderProcessor {
  constructor(
    private validator: OrderValidator,
    private shippingCalculator: ShippingCalculator,
    private paymentGateway: PaymentGateway,
    private emailService: EmailService,
    private inventoryService: InventoryService
  ) {}

  async processOrder(order: Order): Promise<ProcessedOrder> {
    // Each step delegated to focused class
    this.validator.validate(order);
    const shipping = this.shippingCalculator.calculate(order);
    const payment = await this.paymentGateway.charge(order.total + shipping);
    await this.emailService.sendOrderConfirmation(order, payment);
    await this.inventoryService.reduceStock(order.items);

    return { ...order, shipping, payment, status: 'completed' };
  }
}

// OrderValidator.js (NEW - 85 lines, complexity 5)
class OrderValidator {
  validate(order: Order): void {
    this.validateItems(order.items);
    this.validateTotal(order.total);
    this.validateCustomer(order.customer);
  }

  private validateItems(items: OrderItem[]): void {
    if (!items || items.length === 0) {
      throw new ValidationError("Order must contain at least one item");
    }
    // Focused validation logic
  }

  // Other validation methods...
}

// ShippingCalculator.js (NEW - 65 lines, complexity 4)
// PaymentGateway.js (NEW - 125 lines, complexity 6)
// EmailService.js (NEW - 95 lines, complexity 3)
// InventoryService.js (NEW - 115 lines, complexity 7)
```

**Improvements:**
- Complexity: 45 → 8 (82% reduction!)
- Lines: 945 → 145 (85% reduction in main file)
- Single Responsibility: Each class does ONE thing
- Testability: Can now mock dependencies
- Readability: processOrder() method is now 7 lines, obvious flow

**Commit After Each File:**
```bash
git add .
git commit -m "refactor(OrderProcessor): Extract validation, shipping, payment, email, inventory to separate services

- Reduced complexity from 45 to 8
- Implemented SOLID principles (SRP, DIP)
- Improved testability via dependency injection
- All tests passing ✓"
```

**Afternoon (3-4 hours): Files 5-7 Refactoring**

Continue same workflow:
- Files 5-6: 2 hours
- File 7: 1 hour
- Testing & validation: 1 hour

**Mid-Day Status Update:**

Take screenshot of refactored code structure:
```
src/
  order/
    OrderProcessor.js (was 945 lines, now 145)
    OrderValidator.js (new, 85 lines)
    ShippingCalculator.js (new, 65 lines)
    PaymentGateway.js (new, 125 lines)
  email/
    EmailService.js (new, 95 lines)
  inventory/
    InventoryService.js (new, 115 lines)
```

Send quick update:
```markdown
Subject: Midpoint Progress - 7 of 10 Files Complete

Hi [Client],

Excellent progress! We're 70% through the refactoring.

✅ COMPLETED:
- Files 1-7 refactored (70% complete)
- Complexity reduced 60% average
- All tests still passing ✓
- Code now follows SOLID principles

📊 BEFORE/AFTER SNAPSHOT:
- OrderProcessor.js: 945 lines → 145 lines
- Complexity: 45 → 8 (82% reduction!)
- Now 5 focused classes instead of 1 God class

🔧 TOMORROW (Day 3):
- Refactor remaining 3 files
- Create comprehensive documentation
- Generate metrics report
- Record video walkthrough

Screenshot attached showing new architecture.

On track for delivery tomorrow EOD!

Best,
[Your Name]
```

---

### Day 3: Final Refactoring & Documentation (7-8 hours)

**Morning (3 hours): Final Files & Polish**

**Task 1: Refactor Files 8-10** (2.5 hours)
- Apply same workflow as Day 2
- All tests must stay green
- Commit after each file

**Task 2: Final Quality Check** (30 minutes)

Run quality checklist:

**Code Quality:**
- [ ] Cyclomatic complexity <10 per function ✓
- [ ] Function length <20 lines (exceptions documented) ✓
- [ ] File length <200 lines ✓
- [ ] No duplicate code (DRY principle) ✓
- [ ] Magic numbers replaced with named constants ✓
- [ ] Nested conditionals <3 levels deep ✓

**SOLID Compliance:**
- [ ] Single Responsibility: Each class does one thing ✓
- [ ] Open/Closed: Can extend without modifying ✓
- [ ] Liskov Substitution: Subclasses substitutable ✓
- [ ] Interface Segregation: No fat interfaces ✓
- [ ] Dependency Inversion: Depend on abstractions ✓

**Testing:**
- [ ] Test coverage ≥70% (was 45%, now 73%) ✓
- [ ] All tests pass (100% green) ✓
- [ ] Edge cases tested ✓

**Afternoon (4 hours): Documentation & Deliverables**

**Task 3: Create Comprehensive README** (1 hour)

```markdown
# Refactored Architecture

## Overview
This codebase has been refactored following Clean Architecture principles
and the @matthewkerns/software-development-best-practices-guide.

## What Changed

### Before
- Single 945-line OrderProcessor doing everything
- High complexity (average cyclomatic complexity: 18)
- Difficult to test (hard-coded dependencies)
- 8% code duplication
- 45% test coverage

### After
- Modular architecture with focused classes
- Low complexity (average cyclomatic complexity: 7)
- Easy to test (dependency injection)
- <2% code duplication
- 73% test coverage

## New Architecture

```
src/
  order/
    OrderProcessor.ts - Orchestrates order processing
    OrderValidator.ts - Validates order data
    ShippingCalculator.ts - Calculates shipping costs
  payment/
    PaymentGateway.ts - Processes payments
  email/
    EmailService.ts - Sends notifications
  inventory/
    InventoryService.ts - Manages stock
```

## Key Patterns Used

### Dependency Injection
All classes receive dependencies via constructor (testable).

```typescript
class OrderProcessor {
  constructor(
    private validator: OrderValidator,
    private paymentGateway: PaymentGateway,
    // ... other dependencies
  ) {}
}
```

### Single Responsibility Principle
Each class has ONE reason to change.

- OrderValidator: Only changes if validation rules change
- PaymentGateway: Only changes if payment processing changes
- EmailService: Only changes if email templates change

## How to Add New Features

### Example: Add new shipping carrier
1. Create new class implementing `ShippingProvider` interface
2. Update `ShippingCalculator` to use new provider
3. No changes needed in `OrderProcessor` (Open/Closed Principle)

## Testing

All classes are now easily testable:

```typescript
describe('OrderProcessor', () => {
  it('processes valid order', async () => {
    const mockValidator = { validate: jest.fn() };
    const mockPayment = { charge: jest.fn(() => ({ id: '123' })) };

    const processor = new OrderProcessor(mockValidator, mockPayment, ...);
    const result = await processor.processOrder(testOrder);

    expect(result.status).toBe('completed');
  });
});
```

## Performance Impact

- Improved: Code is more maintainable (faster feature development)
- Neutral: Runtime performance unchanged (same logic, better structure)
- Improved: Test execution faster (isolated tests, no DB/API calls)

## Migration Guide

No breaking changes! Public API remains identical:

```typescript
// Still works exactly the same
const order = await orderProcessor.processOrder(orderData);
```

Internal implementation changed, external interface unchanged.

## Next Steps / Recommendations

1. **Add integration tests** for critical workflows (current: unit tests only)
2. **Consider event sourcing** for order state changes (audit trail)
3. **Implement retry logic** for payment failures (idempotency)
4. **Add rate limiting** on order submission (prevent abuse)

## Questions?

Refer to ADRs in `/docs/architecture/` for decision rationale.
```

**Task 4: Write Developer Onboarding Guide** (1 hour)

```markdown
# Developer Onboarding: New Architecture

## For New Developers Joining This Project

### 30-Minute Orientation

**1. Read the README** (10 minutes)
   - Understand new architecture overview
   - See before/after comparison

**2. Review Key Patterns** (10 minutes)
   - Dependency Injection: All classes get dependencies via constructor
   - Single Responsibility: Each class does one thing
   - Interface Segregation: Small, focused interfaces

**3. Run Tests** (10 minutes)
   ```bash
   npm install
   npm test
   npm run test:coverage
   ```
   - All tests should pass ✓
   - Coverage should be 73%+

### Your First Feature

Let's add a discount code feature to understand the architecture.

**Step 1: Understand the Flow**
```
OrderProcessor
  ↓ validates order
OrderValidator
  ↓ calculates shipping
ShippingCalculator
  ↓ APPLY DISCOUNT (new!)
DiscountService (we'll create this)
  ↓ processes payment
PaymentGateway
```

**Step 2: Create DiscountService**
```typescript
// src/discount/DiscountService.ts
export interface DiscountService {
  applyDiscount(order: Order, code: string): Order;
}

export class DiscountServiceImpl implements DiscountService {
  applyDiscount(order: Order, code: string): Order {
    const discount = this.lookupDiscount(code);
    return {
      ...order,
      discount,
      total: order.total - discount
    };
  }

  private lookupDiscount(code: string): number {
    // Discount logic here
  }
}
```

**Step 3: Inject into OrderProcessor**
```typescript
class OrderProcessor {
  constructor(
    private validator: OrderValidator,
    private shippingCalculator: ShippingCalculator,
    private discountService: DiscountService, // NEW
    private paymentGateway: PaymentGateway,
    // ...
  ) {}

  async processOrder(order: Order, discountCode?: string): Promise<ProcessedOrder> {
    this.validator.validate(order);
    const shipping = this.shippingCalculator.calculate(order);

    // NEW: Apply discount if provided
    if (discountCode) {
      order = this.discountService.applyDiscount(order, discountCode);
    }

    const payment = await this.paymentGateway.charge(order.total + shipping);
    // ... rest of flow
  }
}
```

**Step 4: Write Tests**
```typescript
describe('DiscountService', () => {
  it('applies 10% discount for SAVE10 code', () => {
    const service = new DiscountServiceImpl();
    const order = { total: 100, items: [...] };

    const result = service.applyDiscount(order, 'SAVE10');

    expect(result.total).toBe(90);
    expect(result.discount).toBe(10);
  });
});
```

**Step 5: Update Integration Point**
```typescript
// Wherever OrderProcessor is instantiated
const orderProcessor = new OrderProcessor(
  validator,
  shippingCalculator,
  new DiscountServiceImpl(), // NEW
  paymentGateway,
  // ...
);
```

**That's it!** You've added a feature following the new architecture.

### Common Patterns

**Adding new validation rule:**
→ Update `OrderValidator` (Single Responsibility)

**Adding new payment provider:**
→ Create class implementing `PaymentGateway` interface, update DI container

**Adding new email template:**
→ Update `EmailService`, no changes needed elsewhere

**Adding logging:**
→ Inject `Logger` into class constructor, use throughout

### Architecture Decision Records (ADRs)

Before making structural changes, create an ADR:

```markdown
# ADR XXX: [Decision Title]

## Context
Why is this decision needed?

## Decision
What are we doing?

## Alternatives Considered
What else did we consider? Why not those?

## Consequences
What are the trade-offs?
```

### Resources

- Best Practices Guide: @matthewkerns/software-development-best-practices-guide
- Clean Architecture: Book by Robert C. Martin
- SOLID Principles: uncle_bob_martin_solid_principles.pdf
- Team Slack: #engineering-help

### Questions?

Ask in #engineering-help or DM [Your Name]
```

**Task 5: Generate Before/After Metrics Report** (1 hour)

Create PDF report with:

**Executive Summary:**
```
REFACTORING RESULTS SUMMARY

Project: [Client Name] Codebase Refactoring
Duration: 3 days
Files Refactored: 10 (2,145 lines of code)

KEY IMPROVEMENTS:
✓ Cyclomatic Complexity: 18 → 7 (61% reduction)
✓ Code Duplication: 8% → 1.5% (81% reduction)
✓ Test Coverage: 45% → 73% (+28 percentage points)
✓ Linting Errors: 147 → 12 (92% reduction)
✓ Functions >20 lines: 43 → 4 (91% reduction)

BUSINESS IMPACT:
✓ Estimated 3x faster feature development
✓ Reduced bug risk (better separation of concerns)
✓ Easier onboarding for new developers
✓ Improved code maintainability

INVESTMENT ROI:
Cost: $345
Time Saved: ~40 hours of future development time saved
Value: $4,000+ (at $100/hour developer rate)
ROI: 1,059% within first year
```

**Detailed Metrics Tables:**
Include before/after comparison tables for all metrics.

**Architecture Diagrams:**
Show before (monolith) vs after (modular) architecture visually.

**Task 6: Record Video Walkthrough** (30 minutes)

Loom recording script:

```
Hi [Client], [Your Name] here with your refactored codebase walkthrough.

[0:00-1:00] Overview
"I've refactored 10 files totaling 2,145 lines of code. Let me show
you the improvements."

[1:00-5:00] Before/After Comparison
"Here's OrderProcessor.js before: 945 lines, complexity of 45.
After: 145 lines, complexity of 8. That's an 82% reduction!"
[Show side-by-side code comparison]

[5:00-8:00] New Architecture
"I've applied SOLID principles throughout. Each class now has a single
responsibility. Let me walk through the new structure..."
[Show directory structure, explain each module]

[8:00-11:00] Key Improvements
"Here are the measurable improvements..." [Show metrics report]

[11:00-13:00] How to Add Features
"To show how much easier this is now, let me demonstrate adding a
discount code feature..." [Quick demo]

[13:00-15:00] Next Steps
"I've created a developer onboarding guide for your team. I recommend
reviewing the ADRs to understand why each decision was made."

[15:00] Closing
"All documentation is in the PR. I'm available for the next 2 weeks if
you have questions. Thanks!"
```

**End of Day Status Update #3:**

```markdown
Subject: ✅ Code Refactoring COMPLETE - Ready for Delivery

Hi [Client],

Refactoring is complete and ready for your review!

✅ FINAL DELIVERABLES:
1. Refactored code (10 files, 2,145 lines)
   - GitHub PR: [link]
   - All tests passing ✓

2. Before/After Metrics Report (PDF)
   - 61% complexity reduction
   - 81% less code duplication
   - 92% fewer linting errors

3. Architecture Decision Records (ADRs)
   - ADR-001: Refactoring Strategy
   - ADR-002: SOLID Principles Application
   - ADR-003: Dependency Injection Pattern

4. Developer Onboarding Guide
   - 30-minute orientation for new developers
   - "Your First Feature" tutorial
   - Common patterns reference

5. Video Walkthrough (15 minutes)
   - Loom link: [link]
   - Before/after comparison
   - Architecture explanation
   - Feature addition demo

📊 KEY RESULTS:
- Cyclomatic Complexity: 18 → 7 (-61%)
- Code Duplication: 8% → 1.5% (-81%)
- Test Coverage: 45% → 73% (+28pp)
- Estimated 3x faster development velocity

🎯 DELIVERED ON TIME: As promised!

Next step: Please review the PR and let me know if you have questions.
I'm available for 2 weeks for any clarifications or guidance.

Best,
[Your Name]

---
Attachments:
- metrics-report.pdf
- video-walkthrough.mp4 (Loom link)
```

---

## Deliverables Checklist

Before marking project complete:

**Code Deliverables:**
- [ ] Refactored code (Git branch or PR)
- [ ] All tests passing (100% green) ✓
- [ ] Linting/formatting applied ✓
- [ ] No merge conflicts ✓
- [ ] Code review-ready (clean commits, clear messages) ✓

**Documentation Deliverables:**
- [ ] README updated with new architecture ✓
- [ ] Architecture Decision Records (ADRs) created ✓
- [ ] Developer onboarding guide written ✓
- [ ] Inline comments explaining WHY (not WHAT) ✓

**Metrics Deliverables:**
- [ ] Before/after metrics report (PDF) ✓
- [ ] Complexity reduction documented ✓
- [ ] Code duplication reduction shown ✓
- [ ] Test coverage increase recorded ✓

**Communication Deliverables:**
- [ ] Video walkthrough recorded (Loom, 10-15 min) ✓
- [ ] Final status update sent ✓
- [ ] Delivery notification sent ✓

---

## Quality Standards (Must Meet to Deliver)

### Code Quality

**Cyclomatic Complexity:**
- Target: <10 per function
- Acceptable: <15 for complex business logic
- Unacceptable: >20 (must refactor)

**Function Length:**
- Target: <20 lines
- Acceptable: <30 lines with clear sections
- Unacceptable: >50 lines (must extract functions)

**File Length:**
- Target: <200 lines
- Acceptable: <300 lines if single responsibility
- Unacceptable: >500 lines (must extract classes)

**Code Duplication:**
- Target: <2%
- Acceptable: <5%
- Unacceptable: >10% (DRY violations)

### SOLID Principles Compliance

Every refactored class must demonstrate:

**Single Responsibility:**
- [ ] Can describe class in one sentence without "and"
- [ ] Only one reason to change
- [ ] Focused, cohesive functionality

**Open/Closed:**
- [ ] Can add new behavior without modifying existing code
- [ ] Uses abstractions (interfaces, base classes)
- [ ] No switch statements on types

**Liskov Substitution:**
- [ ] Subclasses substitutable for base classes
- [ ] Contracts not weakened in subclasses
- [ ] No instanceof checks

**Interface Segregation:**
- [ ] Interfaces are small and focused
- [ ] Classes don't implement unused methods
- [ ] No "fat" interfaces

**Dependency Inversion:**
- [ ] Depend on abstractions (interfaces), not concretions
- [ ] High-level modules don't import low-level modules directly
- [ ] Dependency injection used throughout

### Testing

- [ ] All existing tests pass (100% green)
- [ ] New tests added for refactored code
- [ ] Test coverage ≥70% (aim for 80%+)
- [ ] Edge cases tested (null, empty, errors)
- [ ] No flaky tests (run 10x, all pass)

### Documentation

- [ ] README explains new architecture
- [ ] ADRs document major decisions
- [ ] Developer onboarding guide complete
- [ ] Inline comments explain WHY (not WHAT)
- [ ] Public APIs have JSDoc/docstrings

---

## Common Issues & Solutions

### Issue 1: Tests Don't Exist

**Problem:** Client has 0% test coverage, can't refactor safely.

**Solution:**
1. Write characterization tests (test current behavior)
2. Aim for 60-70% coverage before refactoring
3. This takes 2-4 hours (may extend timeline by 0.5 day)
4. Communicate to client: "Adding tests first to ensure safety"

**Don't:** Refactor without tests (risky, could break functionality)

### Issue 2: Client Wants More Files Mid-Project

**Problem:** Day 2, client says "Can you also refactor FileX, FileY, FileZ?"

**Solution:**
1. Reference SOW scope limit (10 files OR 2,000 LOC)
2. Check if within scope:
   - If <10 files and <2,000 LOC total: "Yes, I can include those"
   - If >10 files OR >2,000 LOC: "That's outside scope, change order needed"
3. Use Stage 8 change management process
4. Quote additional cost: $50/file or $25/500 LOC

**Email Template:**
```
Hi [Client],

Thanks for identifying additional files that need refactoring! Let me
check our SOW scope:

Current: 7 files refactored (1,450 LOC)
Requested addition: 3 files (850 LOC)
Total: 10 files (2,300 LOC)

Status: This exceeds our 2,000 LOC limit by 300 lines. I can include
these files for an additional $150 (300 LOC × $0.50/line) and 1 day
timeline extension.

Would you like me to send a formal change order?

Alternative: I can prioritize these 3 files and defer 3 lower-priority
files we discussed, keeping us within original scope.

Let me know which option you prefer!

Best,
[Your Name]
```

### Issue 3: Legacy Code Too Complex to Refactor in Time

**Problem:** Code is spaghetti, would take 2x estimated time to refactor properly.

**Solution:**
1. **Don't compromise quality** to hit deadline
2. Assess reality: Can you meet SOW in time limit?
   - Yes: Continue with focused approach
   - No: Escalate to client immediately
3. Propose phased approach:
   - Phase 1 (current SOW): Refactor 10 most critical files
   - Phase 2 (future engagement): Refactor remaining files

**Escalation Email:**
```
Subject: Timeline Risk Identified - Proposed Solution

Hi [Client],

I've hit a complexity issue I want to address proactively.

SITUATION:
The legacy code is more tangled than my initial analysis revealed.
Files 8-10 have deep interdependencies that require refactoring
additional files to do properly.

OPTIONS:
1. Deliver on time with 7 files refactored (instead of 10)
   - Cost: Reduce price by $100 (30% fewer files)
   - Timeline: Original deadline met

2. Extend timeline by 2 days to complete all 10 files properly
   - Cost: Original price ($345)
   - Timeline: [New date]

3. Deliver 10 files on time with partial refactoring
   - NOT RECOMMENDED: Compromises quality, defeats purpose

My recommendation: Option 2 (extend timeline, maintain quality).
This ensures you get the full value of the refactoring.

Let me know by EOD so I can adjust the plan accordingly.

Best,
[Your Name]
```

### Issue 4: Client Doesn't Understand ADRs or Documentation Value

**Problem:** Client says "Just send me the code, I don't need docs."

**Solution:**
1. Explain value concretely
2. Emphasize ROI (saves them time/money)
3. Documentation is part of SOW deliverables (non-negotiable)

**Response:**
```
I understand you're eager to get the refactored code! The documentation
is actually a key part of the value you're getting:

📚 Developer Onboarding Guide:
Saves your team 5-10 hours figuring out the new architecture. They can
onboard in 30 minutes instead of 2 days.

📄 Architecture Decision Records (ADRs):
Answers "why did we do it this way?" preventing future developers from
undoing good decisions. Saves 10+ hours of rework.

📊 Metrics Report:
Quantifies the improvement. You can show your team/stakeholders the
measurable impact: "61% complexity reduction, 3x faster development."

Total time saved: ~20 hours (worth $2,000 at $100/hour developer rate)
Your investment: $345
ROI: 479%

These deliverables are included in your package per our SOW. They'll
be delivered together with the code tomorrow.

Trust me, your future self will thank you for having this documentation!

Best,
[Your Name]
```

---

## Adjusting for Other Packages

### Basic Package ($145, 2 days)

Compress Standard workflow:

**Day 1:**
- Analysis + Planning (3 hours)
- Refactor files 1-2 (3 hours)

**Day 2:**
- Refactor file 3 (2 hours)
- Quick README (1 hour)
- Simple metrics report (1 hour)
- Short video walkthrough (30 min)

**Deliverables:**
- Refactored code (3 files)
- Basic metrics report (5 pages)
- Simple README
- 5-minute video walkthrough
- No ADRs, no onboarding guide (Standard+ only)

### Premium Package ($695, 5 days)

Expand Standard workflow:

**Days 1-2:** Same as Standard (analysis + planning + refactor 10 files)

**Day 3:** Refactor files 11-20 (full day)

**Day 4:** Advanced documentation
- Comprehensive ADRs for all major decisions
- Team training materials
- Best practices guide integration
- Future roadmap (Phase 2 recommendations)

**Day 5:** Knowledge transfer
- 60-minute team training session (live)
- Q&A with developers
- PR review with team
- Handoff and transition planning

**Deliverables:**
- Refactored code (20 files)
- Comprehensive metrics report (15-20 pages)
- Full documentation suite
- Architecture decision records (5-10 ADRs)
- Team training session (60 min)
- Future roadmap (Phase 2 plan)
- 20-minute video walkthrough

---

## Time Tracking & Profitability

### Time Budget (Standard Package)

**Billable Hours:** $345 / $100/hour = 3.45 hours???

**NO! Pricing is value-based, not hourly.**

**Actual Time Budget:** 18-20 hours over 3 days

**Why profitable at $345?**
- Repeatable process (efficiency improves)
- Templates and tools reduce time
- Premium package offsets lower-tier margins
- Upsell potential (Phase 2 engagements)

**Time Breakdown:**
| Activity | Hours | % of Time |
|----------|-------|-----------|
| Analysis & Planning | 4 | 20% |
| Refactoring | 10 | 50% |
| Documentation | 4 | 20% |
| Communication | 1 | 5% |
| Admin & Buffer | 1 | 5% |
| **Total** | **20** | **100%** |

**Profitability:**
- Gross: $345
- Time: 20 hours
- Effective rate: $17.25/hour (LOW!)

**How to improve:**
1. Get faster (experience → 20 hours becomes 15 hours)
2. Use templates (save 2-3 hours)
3. Upsell to Premium (better margin: $695 / 32 hours = $21.72/hour)
4. Upsell Phase 2 (more files to refactor at higher rate)

**Target:** 15 hours per Standard package = $23/hour effective rate

---

## Continuous Improvement

### After Each Refactoring Project

**Retrospective (15 minutes):**
1. Did I meet time estimate? (If no, why not?)
2. What took longer than expected?
3. What tools/templates would have saved time?
4. Was client satisfied? (quality, communication, timeliness)
5. Would I take this project again at this price?

**Update Process:**
- Add new code smells encountered to checklist
- Refine time estimates based on actuals
- Improve documentation templates
- Document new patterns discovered

**Track Metrics:**
- Time per package (Basic: __ hrs, Standard: __ hrs, Premium: __ hrs)
- Complexity reduction % (target: 50%+)
- Client satisfaction (NPS, testimonials)
- Upsell rate (target: 30%)

---

## Related Resources

**Operational Framework:**
- `/playbooks/07-work-execution/service-playbooks/code-refactoring/FRAMEWORK.md` - Technical standards

**Best Practices Guide:**
- `node_modules/@matthewkerns/software-development-best-practices-guide/`

**Communication:**
- `../status-updates.md` - Status update templates
- `../risk-escalation.md` - Risk communication templates

**Related Stages:**
- Stage 6: Agreement & SOW (defines scope)
- Stage 8: Change Management (handle scope creep)
- Stage 9: Delivery & Acceptance (final handoff)

---

## Key Takeaways

1. **Analysis before action** - Day 1 planning prevents Day 3 surprises
2. **Test continuously** - Tests must stay green after every change
3. **Commit frequently** - Small, working increments (easy to revert)
4. **Communicate proactively** - Don't wait for client to ask "How's it going?"
5. **Document as you go** - Don't leave it for the end (you'll forget context)
6. **Quality over speed** - Never compromise to hit deadline
7. **Protect your scope** - Use change orders for additions
8. **Learn and improve** - Track time, refine process, get faster

**Remember:** Your reputation is built on consistent, high-quality delivery. Every project is a showcase of your professionalism.
