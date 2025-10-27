# Code Refactoring Framework

**Version:** 1.0
**Last Updated:** 2025-10-26
**Service:** Code Refactoring - Vibe Code Cleanup (P0 Development)
**Reference:** @matthewkerns/software-development-best-practices-guide

---

## Overview

This framework guides execution of enterprise-grade code refactoring using Clean Architecture principles and the software-development-best-practices-guide methodology.

**Packages:**
- **Basic:** Up to 3 files or 500 lines, ~4-6 hours
- **Standard:** Up to 10 files or 2000 lines, ~12-16 hours  
- **Premium:** Up to 20 files or 5000 lines, ~24-32 hours

---

## Pre-Refactoring Assessment

### Initial Analysis Checklist

#### 1. Understand Current State
- [ ] **Read entire codebase** (not just target files)
- [ ] **Identify architecture patterns** (MVC, layered, etc.)
- [ ] **Map dependencies** (what imports what)
- [ ] **Find entry points** (main functions, API routes)
- [ ] **Check test coverage** (existing tests to preserve)

#### 2. Measure Baseline Metrics
- [ ] **Cyclomatic Complexity** (McCabe complexity per function)
  - Tool: `radon cc` (Python), `eslint-plugin-complexity` (JS), `SonarQube`
  - Target: <10 per function (complex if >15, very complex if >20)
  
- [ ] **Coupling Metrics** (dependencies between modules)
  - Tool: `madge` (JS), `pydeps` (Python)
  - Count: How many modules import each file?
  
- [ ] **Code Duplication** (copy-paste code)
  - Tool: `jscpd` (JS), `PMD CPD` (multi-lang)
  - Target: <3% duplication
  
- [ ] **Lines of Code** (per file, per function)
  - Target: <200 lines/file, <20 lines/function
  
- [ ] **Technical Debt Ratio** (SonarQube metric)
  - Target: <5% (time to fix vs development time)

#### 3. Identify Code Smells
Reference: `node_modules/@matthewkerns/software-development-best-practices-guide/99-reference/CODE_SMELLS_CHECKLIST.md`

**Critical Smells (Fix Immediately):**
- [ ] Long methods (>50 lines)
- [ ] Large classes (>500 lines)
- [ ] Long parameter lists (>4 parameters)
- [ ] Duplicate code (copy-paste)
- [ ] Dead code (unused functions/variables)
- [ ] Magic numbers (unexplained constants)
- [ ] Nested conditionals (>3 levels deep)

**High-Priority Smells:**
- [ ] Feature envy (method uses data from another class more than its own)
- [ ] Data clumps (same group of variables appearing together)
- [ ] Primitive obsession (using primitives instead of objects)
- [ ] Switch statements (could be polymorphism)
- [ ] Speculative generality (code for future that never comes)

#### 4. Technology Stack Assessment
- [ ] **Language/Framework:** [React, Vue, Node.js, Python, etc.]
- [ ] **Version:** [Check if outdated - upgrade opportunity?]
- [ ] **Testing Framework:** [Jest, Mocha, pytest, etc.]
- [ ] **Linting/Formatting:** [ESLint, Prettier, Black, etc.]
- [ ] **Build Tools:** [Webpack, Vite, tsc, etc.]

---

## Refactoring Strategy

### Prioritization (Always Do In This Order)

**Phase 1: Safety Net (Before Any Changes)**
1. **Add Tests** (if <50% coverage)
   - Write characterization tests (test current behavior, even if wrong)
   - Aim for 70%+ coverage before refactoring
   - Focus on public APIs and critical paths

2. **Set Up CI/CD** (if not exists)
   - Automated tests run on every commit
   - Linting enforced
   - Build verification

**Phase 2: Extract & Isolate**
3. **Extract Functions** (long methods → small functions)
4. **Extract Classes** (large classes → focused classes)
5. **Extract Modules** (organize by feature/domain)

**Phase 3: Simplify**
6. **Remove Duplication** (DRY principle)
7. **Simplify Conditionals** (early returns, guard clauses)
8. **Reduce Coupling** (dependency injection, interfaces)

**Phase 4: Polish**
9. **Rename for Clarity** (variables, functions, classes)
10. **Add Documentation** (JSDoc, docstrings - explain WHY not WHAT)
11. **Optimize Performance** (only if metrics show need)

---

## SOLID Principles Implementation

Reference: `node_modules/@matthewkerns/software-development-best-practices-guide/01-foundations/`

### S - Single Responsibility Principle
**Rule:** Each class/module does ONE thing

**Check:**
- [ ] Can you describe the class in one sentence without "and"?
- [ ] Would changing one requirement affect only this class?
- [ ] Does the class have <200 lines? (rule of thumb)

**Refactor:**
```javascript
// BEFORE: Class does too much
class UserController {
  saveUser(user) { /* DB logic */ }
  sendEmail(user) { /* Email logic */ }
  validateUser(user) { /* Validation logic */ }
}

// AFTER: Separated responsibilities
class UserRepository {
  save(user) { /* DB logic */ }
}
class EmailService {
  sendWelcome(user) { /* Email logic */ }
}
class UserValidator {
  validate(user) { /* Validation logic */ }
}
```

### O - Open/Closed Principle
**Rule:** Open for extension, closed for modification

**Check:**
- [ ] Can you add new behavior without changing existing code?
- [ ] Are there switch statements that grow with new types?

**Refactor:**
```javascript
// BEFORE: Must modify for each new payment type
function processPayment(type, amount) {
  if (type === 'credit') { /* ... */ }
  else if (type === 'paypal') { /* ... */ }
  else if (type === 'bitcoin') { /* ... */ } // Adding this = modification
}

// AFTER: New types extend without modifying
class PaymentProcessor {
  process(paymentMethod, amount) {
    return paymentMethod.pay(amount);
  }
}
class CreditCard { pay(amount) { /* ... */ } }
class PayPal { pay(amount) { /* ... */ } }
class Bitcoin { pay(amount) { /* ... */ } } // Add without changing existing
```

### L - Liskov Substitution Principle
**Rule:** Subclasses should be substitutable for base classes

**Check:**
- [ ] Can you swap child class for parent without breaking?
- [ ] Do subclasses strengthen, not weaken, contracts?

**Refactor:**
```javascript
// BEFORE: Violates LSP (Square changes Rectangle behavior)
class Rectangle {
  setWidth(w) { this.width = w; }
  setHeight(h) { this.height = h; }
}
class Square extends Rectangle {
  setWidth(w) { this.width = this.height = w; } // Unexpected!
}

// AFTER: Proper abstraction
class Shape { area() { /* abstract */ } }
class Rectangle extends Shape { area() { return width * height; } }
class Square extends Shape { area() { return side * side; } }
```

### I - Interface Segregation Principle
**Rule:** Clients shouldn't depend on interfaces they don't use

**Check:**
- [ ] Are classes forced to implement methods they don't need?
- [ ] Are interfaces "fat" with many unrelated methods?

**Refactor:**
```javascript
// BEFORE: Fat interface
interface Worker {
  work();
  eat();
  sleep();
}
class Robot implements Worker { // Robot doesn't eat/sleep!
  work() { /* ... */ }
  eat() { throw new Error("Robots don't eat"); } // Forced to implement
  sleep() { throw new Error("Robots don't sleep"); }
}

// AFTER: Segregated interfaces
interface Workable { work(); }
interface Eatable { eat(); }
interface Sleepable { sleep(); }
class Human implements Workable, Eatable, Sleepable { /* ... */ }
class Robot implements Workable { work() { /* ... */ } }
```

### D - Dependency Inversion Principle
**Rule:** Depend on abstractions, not concretions

**Check:**
- [ ] Are high-level modules importing low-level modules directly?
- [ ] Are classes tightly coupled to specific implementations?

**Refactor:**
```javascript
// BEFORE: High-level depends on low-level (MySQL)
class UserService {
  constructor() {
    this.db = new MySQLDatabase(); // Tight coupling
  }
  getUser(id) {
    return this.db.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}

// AFTER: Depends on abstraction
interface Database {
  query(sql: string): any;
}
class UserService {
  constructor(private db: Database) {} // Inject dependency
  getUser(id) {
    return this.db.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}
class MySQLDatabase implements Database { /* ... */ }
class PostgreSQLDatabase implements Database { /* ... */ }
```

---

## Clean Architecture Patterns

Reference: Robert C. Martin's "Clean Architecture"

### Layered Architecture

```
┌─────────────────────────────────────┐
│   Presentation Layer (UI/API)       │ ← Controllers, Routes, Views
├─────────────────────────────────────┤
│   Application Layer (Use Cases)     │ ← Business Logic, Orchestration
├─────────────────────────────────────┤
│   Domain Layer (Entities)           │ ← Core Business Rules, Models
├─────────────────────────────────────┤
│   Infrastructure Layer (External)   │ ← Database, API Clients, File System
└─────────────────────────────────────┘

Rule: Dependencies point INWARD (Presentation → Application → Domain)
      Infrastructure implements interfaces defined by Domain/Application
```

**Refactoring Checklist:**
- [ ] **Domain layer** has zero dependencies on infrastructure
- [ ] **Application layer** orchestrates domain logic (no UI concerns)
- [ ] **Presentation layer** is thin (delegates to application)
- [ ] **Infrastructure** is pluggable (swap MySQL for Postgres without touching domain)

### Dependency Injection Pattern

**Check:**
- [ ] Are dependencies created inside classes? (BAD - hard to test)
- [ ] Are dependencies passed as constructor arguments? (GOOD - testable)

**Refactor:**
```javascript
// BEFORE: Hard to test (creates own dependencies)
class OrderService {
  constructor() {
    this.emailService = new EmailService(); // Can't mock in tests
    this.paymentGateway = new StripeGateway(); // Locked to Stripe
  }
}

// AFTER: Dependencies injected (easy to test)
class OrderService {
  constructor(emailService, paymentGateway) { // Inject
    this.emailService = emailService;
    this.paymentGateway = paymentGateway;
  }
}
// Usage
const orderService = new OrderService(
  new EmailService(), 
  new StripeGateway()
);
// Tests
const mockEmail = { send: jest.fn() };
const mockPayment = { charge: jest.fn() };
const testService = new OrderService(mockEmail, mockPayment);
```

---

## Refactoring Patterns Catalog

Reference: `node_modules/@matthewkerns/software-development-best-practices-guide/05-refactoring-and-improvement/`

### Pattern 1: Extract Function

**When:** Method >20 lines, complex logic, duplicate code

**Steps:**
1. Identify chunk of code that does one thing
2. Create new function with descriptive name
3. Move code to new function
4. Replace original with function call
5. Run tests

```javascript
// BEFORE
function processOrder(order) {
  // Validate
  if (!order.items || order.items.length === 0) {
    throw new Error("No items");
  }
  if (order.total < 0) {
    throw new Error("Negative total");
  }
  
  // Calculate shipping
  let shipping = 0;
  if (order.total < 50) shipping = 10;
  else if (order.total < 100) shipping = 5;
  else shipping = 0;
  
  // Apply discount
  let discount = 0;
  if (order.customer.tier === 'gold') discount = 0.15;
  else if (order.customer.tier === 'silver') discount = 0.10;
  
  return order.total + shipping - (order.total * discount);
}

// AFTER
function processOrder(order) {
  validateOrder(order);
  const shipping = calculateShipping(order.total);
  const discount = calculateDiscount(order.customer, order.total);
  return order.total + shipping - discount;
}

function validateOrder(order) {
  if (!order.items || order.items.length === 0) {
    throw new Error("No items");
  }
  if (order.total < 0) {
    throw new Error("Negative total");
  }
}

function calculateShipping(total) {
  if (total < 50) return 10;
  if (total < 100) return 5;
  return 0;
}

function calculateDiscount(customer, total) {
  const rates = { gold: 0.15, silver: 0.10 };
  const rate = rates[customer.tier] || 0;
  return total * rate;
}
```

### Pattern 2: Replace Conditional with Polymorphism

**When:** switch/if-else chains based on type

**Steps:**
1. Create base class/interface
2. Create subclass for each case
3. Move behavior to subclasses
4. Use polymorphism instead of conditionals

```javascript
// BEFORE
class Bird {
  getSpeed() {
    switch (this.type) {
      case 'EUROPEAN': return this.getBaseSpeed();
      case 'AFRICAN': return this.getBaseSpeed() - this.loadFactor;
      case 'NORWEGIAN': return this.isNailed ? 0 : this.getBaseSpeed();
      default: throw new Error('Unknown bird');
    }
  }
}

// AFTER
class Bird {
  getSpeed() { throw new Error('Abstract method'); }
}
class European extends Bird {
  getSpeed() { return this.getBaseSpeed(); }
}
class African extends Bird {
  getSpeed() { return this.getBaseSpeed() - this.loadFactor; }
}
class Norwegian extends Bird {
  getSpeed() { return this.isNailed ? 0 : this.getBaseSpeed(); }
}
```

### Pattern 3: Introduce Parameter Object

**When:** Functions with 4+ parameters, same parameters appearing together

**Steps:**
1. Create class to hold related parameters
2. Replace parameter list with single object
3. Move behavior to parameter object if appropriate

```javascript
// BEFORE
function createUser(firstName, lastName, email, phone, address, city, state, zip) {
  // 8 parameters!
  // ...
}
createUser('John', 'Doe', 'john@example.com', '555-1234', '123 Main', 'NYC', 'NY', '10001');

// AFTER
class UserDetails {
  constructor({ firstName, lastName, email, phone, address }) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phone = phone;
    this.address = address;
  }
  
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

class Address {
  constructor({ street, city, state, zip }) {
    this.street = street;
    this.city = city;
    this.state = state;
    this.zip = zip;
  }
}

function createUser(userDetails) {
  // 1 parameter!
  // ...
}
createUser(new UserDetails({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phone: '555-1234',
  address: new Address({ street: '123 Main', city: 'NYC', state: 'NY', zip: '10001' })
}));
```

### Pattern 4: Replace Magic Number with Named Constant

**When:** Unexplained numbers in code

```javascript
// BEFORE
if (user.age > 18) { /* ... */ }
if (cart.total < 50) { shipping = 10; }

// AFTER
const ADULT_AGE = 18;
const FREE_SHIPPING_THRESHOLD = 50;
const STANDARD_SHIPPING_COST = 10;

if (user.age > ADULT_AGE) { /* ... */ }
if (cart.total < FREE_SHIPPING_THRESHOLD) { 
  shipping = STANDARD_SHIPPING_COST; 
}
```

### Pattern 5: Replace Nested Conditional with Guard Clauses

**When:** Nested if statements make code hard to read

```javascript
// BEFORE
function getPayAmount() {
  let result;
  if (isDead) {
    result = deadAmount();
  } else {
    if (isSeparated) {
      result = separatedAmount();
    } else {
      if (isRetired) {
        result = retiredAmount();
      } else {
        result = normalPayAmount();
      }
    }
  }
  return result;
}

// AFTER
function getPayAmount() {
  if (isDead) return deadAmount();
  if (isSeparated) return separatedAmount();
  if (isRetired) return retiredAmount();
  return normalPayAmount();
}
```

---

## Error Handling Patterns

Reference: `node_modules/@matthewkerns/software-development-best-practices-guide/01-foundations/ERROR_HANDLING.md`

### Centralized Error Handling

**BEFORE: Error handling scattered**
```javascript
async function getUser(id) {
  try {
    const user = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return user;
  } catch (err) {
    console.log('Error getting user:', err); // Bad: just log
    return null; // Bad: swallow error
  }
}

async function updateUser(id, data) {
  try {
    await db.query('UPDATE users SET ? WHERE id = ?', [data, id]);
  } catch (err) {
    console.log('Error updating user:', err); // Duplicate error handling
    throw err; // Inconsistent with getUser
  }
}
```

**AFTER: Centralized error handling**
```javascript
class DatabaseError extends Error {
  constructor(message, query, cause) {
    super(message);
    this.name = 'DatabaseError';
    this.query = query;
    this.cause = cause;
  }
}

async function getUser(id) {
  try {
    const user = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    if (!user) throw new Error('User not found');
    return user;
  } catch (err) {
    throw new DatabaseError('Failed to get user', 'SELECT users', err);
  }
}

async function updateUser(id, data) {
  try {
    await db.query('UPDATE users SET ? WHERE id = ?', [data, id]);
  } catch (err) {
    throw new DatabaseError('Failed to update user', 'UPDATE users', err);
  }
}

// Centralized handler (Express middleware)
app.use((err, req, res, next) => {
  if (err instanceof DatabaseError) {
    logger.error('Database error:', { query: err.query, cause: err.cause });
    res.status(500).json({ error: 'Database operation failed' });
  } else {
    logger.error('Unexpected error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

---

## Performance Optimization (Only If Needed)

**Rule:** Measure before optimizing. Don't guess at bottlenecks.

### 1. Database Query Optimization

**Check:**
- [ ] **N+1 queries?** (Loop executing query each iteration)
- [ ] **Missing indexes?** (Check EXPLAIN ANALYZE)
- [ ] **SELECT *?** (Fetch only needed columns)
- [ ] **No pagination?** (Loading all rows)

**Refactor:**
```javascript
// BEFORE: N+1 query problem
const posts = await Post.findAll();
for (let post of posts) {
  post.author = await User.findById(post.authorId); // Query per post!
}

// AFTER: Join or eager loading
const posts = await Post.findAll({
  include: [{ model: User, as: 'author' }] // One query with JOIN
});
```

### 2. Memoization (Caching Expensive Calculations)

```javascript
// BEFORE: Recalculates every time
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2); // Exponential time!
}

// AFTER: Memoized
const fibCache = new Map();
function fibonacci(n) {
  if (n <= 1) return n;
  if (fibCache.has(n)) return fibCache.get(n);
  const result = fibonacci(n - 1) + fibonacci(n - 2);
  fibCache.set(n, result);
  return result;
}
```

---

## Testing During Refactoring

### Test-Driven Refactoring Process

**Golden Rule:** Tests must pass before AND after every refactor.

1. **Write Characterization Tests** (if none exist)
   - Test current behavior (even if wrong)
   - Aim for 70%+ coverage of code being refactored
   
2. **Refactor in Small Steps**
   - Make one change
   - Run tests
   - Commit if green
   - Repeat
   
3. **Update Tests** (only if behavior changes intentionally)
   - If refactoring changes observable behavior, update tests
   - If tests break, undo refactor (too big a step)

### Example: Safe Refactoring Workflow

```bash
# 1. Add tests
npm test -- --coverage
# Coverage: 45% → Need more tests!

# Write tests for current behavior
# ...tests added...
# Coverage: 75% → Good enough

# 2. Make small refactor
# Extract function: calculateShipping()
npm test
# ✓ All tests pass

git add .
git commit -m "Extract calculateShipping function"

# 3. Next small refactor
# Extract function: calculateDiscount()
npm test
# ✓ All tests pass

git add .
git commit -m "Extract calculateDiscount function"

# Repeat...
```

---

## Documentation Standards

### Code Comments (Explain WHY, Not WHAT)

**BAD Comments:**
```javascript
// Increment counter
counter++;

// Loop through users
for (let user of users) {
  // ...
}
```

**GOOD Comments:**
```javascript
// Increment counter to track failed login attempts.
// After 5 attempts, account is locked per security policy.
counter++;

// Process users in batches of 100 to avoid overwhelming email service.
// Email provider rate limit is 10 req/sec (600/min), batch processing
// keeps us well under that threshold.
for (let batch of batchUsers(users, 100)) {
  await processUserBatch(batch);
  await sleep(1000); // Respect rate limit
}
```

### JSDoc / Docstring Examples

```javascript
/**
 * Calculates shipping cost based on order total and customer tier.
 * 
 * Business Rules:
 * - Orders <$50: $10 flat rate
 * - Orders $50-$99: $5 flat rate
 * - Orders $100+: FREE
 * - Gold tier customers: Always FREE
 * 
 * @param {number} orderTotal - Total order amount in dollars
 * @param {string} customerTier - Customer tier ('gold', 'silver', 'bronze')
 * @returns {number} Shipping cost in dollars
 * 
 * @example
 * calculateShipping(45, 'bronze') // Returns 10
 * calculateShipping(75, 'silver') // Returns 5
 * calculateShipping(45, 'gold') // Returns 0 (gold = always free)
 */
function calculateShipping(orderTotal, customerTier) {
  if (customerTier === 'gold') return 0;
  if (orderTotal < 50) return 10;
  if (orderTotal < 100) return 5;
  return 0;
}
```

---

## Quality Checklist (Before Delivery)

### Code Quality
- [ ] **Cyclomatic complexity** <10 per function
- [ ] **Function length** <20 lines (exceptions documented)
- [ ] **File length** <200 lines (exceptions documented)
- [ ] **No duplicate code** (DRY principle)
- [ ] **Magic numbers replaced** with named constants
- [ ] **Nested conditionals** <3 levels deep

### SOLID Compliance
- [ ] **Single Responsibility:** Each class does one thing
- [ ] **Open/Closed:** Can extend without modifying
- [ ] **Liskov Substitution:** Subclasses substitutable
- [ ] **Interface Segregation:** No fat interfaces
- [ ] **Dependency Inversion:** Depend on abstractions

### Clean Architecture
- [ ] **Layered properly** (Presentation → Application → Domain → Infrastructure)
- [ ] **Dependencies point inward** (no circular dependencies)
- [ ] **Domain layer** has zero infrastructure dependencies
- [ ] **Dependency injection** used throughout

### Testing
- [ ] **Test coverage** ≥70% (aim for 80%+)
- [ ] **All tests pass** (100% green)
- [ ] **Edge cases tested** (empty arrays, null values, errors)
- [ ] **Integration tests** for critical paths

### Documentation
- [ ] **README updated** (architecture changes documented)
- [ ] **Inline comments** explain WHY (not WHAT)
- [ ] **JSDoc/docstrings** on public APIs
- [ ] **ADRs created** for major architectural decisions

### Performance
- [ ] **No N+1 queries** (database)
- [ ] **Memoization** for expensive calculations
- [ ] **Lazy loading** where appropriate
- [ ] **Bundle size** not increased significantly

---

## Deliverable Package Checklist

### What Client Receives

**1. Refactored Code** (Git branch or PR)
- [ ] Clean, readable code following best practices
- [ ] All tests passing
- [ ] Linting/formatting applied

**2. Before/After Metrics Report** (PDF)
- [ ] Complexity metrics (before vs after)
- [ ] Code duplication percentage
- [ ] Test coverage increase
- [ ] Lines of code reduced

**3. Architecture Decision Records** (ADRs in markdown)
- [ ] Why each refactoring was done
- [ ] Alternative approaches considered
- [ ] Trade-offs made

**4. Developer Onboarding Guide** (markdown)
- [ ] New architecture explained
- [ ] Key patterns used
- [ ] How to add features following new patterns

**5. Video Walkthrough** (10-15 min Loom)
- [ ] Overview of changes
- [ ] Before/after comparison
- [ ] Key improvements highlighted
- [ ] Next steps for team

---

## Common Refactoring Mistakes to Avoid

1. **Refactoring Without Tests**
   - ❌ Never refactor code without tests
   - ✓ Write tests first, then refactor

2. **Changing Behavior**
   - ❌ Refactoring shouldn't change observable behavior
   - ✓ If behavior changes, it's a feature not refactoring

3. **Too Big Steps**
   - ❌ Trying to refactor entire module at once
   - ✓ Small steps, test after each

4. **Optimizing Prematurely**
   - ❌ "This could be faster if..."
   - ✓ Measure first, optimize only bottlenecks

5. **Breaking Working Code**
   - ❌ "Let me just try this..."
   - ✓ Keep tests green, commit often

6. **Over-Engineering**
   - ❌ Adding abstraction layers "just in case"
   - ✓ Simplest design that works now

7. **Ignoring the Team**
   - ❌ Refactoring in isolation
   - ✓ Communicate changes, pair program

---

## Time Estimates by Package

### Basic Package (3 files, 500 lines)
- Pre-assessment: 1 hour
- Refactoring: 2-3 hours
- Testing: 1 hour
- Documentation: 0.5 hour
- **Total: 4-6 hours**

### Standard Package (10 files, 2000 lines)
- Pre-assessment: 2 hours
- Refactoring: 6-8 hours
- Testing: 2-3 hours
- Documentation: 2 hours
- **Total: 12-16 hours**

### Premium Package (20 files, 5000 lines)
- Pre-assessment: 4 hours
- Refactoring: 12-16 hours
- Testing: 4-6 hours
- Documentation: 4-6 hours
- **Total: 24-32 hours**

---

## Post-Delivery

### Follow-Up Support
- Answer questions about refactored code
- Explain architectural decisions
- Guide team on maintaining patterns
- Review PRs using new patterns (Premium)

### Upsell Opportunities
- **More files need refactoring?** Offer additional package
- **Full Clean Architecture transformation?** Larger engagement
- **Team training?** Workshop on patterns used
- **Ongoing code reviews?** Monthly retainer

---

**Version History:**
- v1.0 (2025-10-26): Initial framework created

**Next Revision:** After 5 refactoring projects, update with learnings
