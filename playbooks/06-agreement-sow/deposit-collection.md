# Deposit Collection Procedures

**How to Collect Initial Payment After SOW Signed**

---

## Overview

The deposit (typically Phase 0 payment or 25-50% of project total) is the most critical payment to collect. It:
- Confirms client's commitment to the project
- Covers your initial time investment (planning, BRD creation)
- Filters out tire-kickers and non-serious clients
- Establishes payment relationship

**Golden Rule:** NEVER start work until deposit clears.

---

## Step 1: SOW Signed - Send Invoice Immediately

### Timing

**Within 24 hours of receiving signed SOW:**
- Create and send invoice
- Include clear payment instructions
- Set expectations for payment timeline
- Confirm start date is contingent on payment

### Invoice Creation

#### Recommended Tools

**For US clients:**
- **Stripe Invoicing** (recommended) - Professional, card payments, ACH, automatic reminders
- **PayPal Invoicing** - Widely accepted, higher fees
- **QuickBooks** - Full accounting integration
- **FreshBooks** - Good for recurring clients
- **Wave** - Free for basic invoicing

**For international clients:**
- **Wise (TransferWise)** - Low currency conversion fees
- **Stripe** - Supports 135+ currencies
- **PayPal** - Universal but higher international fees

#### Invoice Must Include

```
INVOICE

Invoice #: [Unique number - e.g., INV-2025-001]
Invoice Date: [Date]
Due Date: [Date + 7 days]
SOW Reference: SOW-2025-001

Bill To:
[Client Legal Name]
[Client Address]
[Client Email]

From:
[Your Legal Name/Company]
[Your Address]
[Your Tax ID if applicable]

DESCRIPTION:
Phase 0: Architecture & Business Requirements Document
Per SOW-2025-001 signed [date]

Amount: $3,600.00
Payment Due: Within 7 days ([specific date])

PAYMENT METHODS:

Option 1: Bank Transfer (ACH) - No fees, preferred
  Account Name: [Your name]
  Account #: [Number]
  Routing #: [Number]
  Bank: [Bank name]

Option 2: Credit Card (Stripe) - 3% processing fee
  [Stripe payment link]
  Total with fee: $3,708.00

Option 3: PayPal - 3.5% processing fee
  Email: [your paypal email]
  Total with fee: $3,726.00

TERMS:
- Due within 7 days of invoice date
- Late payments: 1.5% monthly interest (18% APR)
- Work begins only after payment clears
- Non-refundable per SOW Section 3.2

Questions? [Your email / phone]
```

**Invoice as PDF:** Send as professional PDF attachment, not just email text

---

### Email Template: Invoice Delivery

```
Subject: Invoice [#INV-2025-001] - [Project Name] Phase 0 Deposit

Hi [Client Name],

Thank you for signing the SOW for [Project Name]! I'm excited to get started.

Attached is Invoice #INV-2025-001 for the Phase 0 deposit: $3,600

PAYMENT DUE: [Date - 7 days from today]

Payment Methods (choose one):
1. Bank transfer/ACH (no fees, preferred) - Details in invoice
2. Credit card via Stripe (+3% fee) - [payment link]
3. PayPal (+3.5% fee) - [payment link or email]

NEXT STEPS:
1. Submit payment using preferred method above
2. Reply to this email when payment sent (helps me track)
3. I'll confirm receipt within 24 hours
4. Phase 0 begins [X] business days after payment clears

KICKOFF MEETING:
Once payment clears, I'll send calendar invite for our kickoff meeting
where we'll begin the BRD creation process.

Please let me know if you have any questions about payment or if you need
alternative payment arrangements.

Looking forward to working together!

Best,
[Your Name]
[Your Contact Info]

---
Attachments:
- Invoice_INV-2025-001.pdf
- SOW-2025-001.pdf (for your records)
```

---

## Step 2: Payment Tracking

### Create Payment Tracking Spreadsheet

| Invoice # | Client | Project | Amount | Sent Date | Due Date | Paid Date | Method | Status | Days Overdue |
|-----------|--------|---------|--------|-----------|----------|-----------|--------|--------|--------------|
| INV-2025-001 | ACME Corp | Website | $3,600 | Jan 15 | Jan 22 | Jan 20 | ACH | PAID | 0 |
| INV-2025-002 | StartupXYZ | App Dev | $8,000 | Jan 18 | Jan 25 | - | - | PENDING | - |

**Status values:**
- SENT - Invoice delivered, awaiting payment
- PENDING - Client acknowledged, payment in process
- PAID - Payment received and cleared
- OVERDUE - Past due date
- DISPUTED - Client questioning invoice
- WRITTEN OFF - Uncollectible (rarely)

### Daily Check

**Every morning:**
- Check bank account / Stripe / PayPal for deposits
- Match deposits to invoices
- Send payment confirmation emails
- Update tracking spreadsheet

---

## Step 3: Payment Confirmation

### When Payment Received

**Within 24 hours of payment clearing:**

```
Subject: Payment Received - [Project Name] Ready to Start!

Hi [Client Name],

Great news! I've confirmed receipt of your $3,600 payment for Phase 0.

PAYMENT DETAILS:
- Amount: $3,600.00
- Method: [ACH / Card / PayPal]
- Date Received: [Date]
- Invoice: INV-2025-001 - PAID IN FULL

NEXT STEPS:

1. KICKOFF MEETING: [Date/time]
   - [Calendar invite link or attachment]
   - We'll discuss project goals, timeline, and BRD process
   - Duration: 90 minutes
   - Please come prepared with [any prep work if applicable]

2. PHASE 0 START DATE: [Date]
   - I'll begin BRD creation immediately after kickoff
   - Expected completion: [Date - 1 week later]
   - You'll have 3-5 days to review before we begin Phase 1

3. PROJECT WORKSPACE:
   - GitHub: [repo link] (access granted)
   - Slack: [channel link] (invitation sent)
   - Project Management: [tool link] (invitation sent)

Please confirm you've received:
- Calendar invite for kickoff meeting
- Access to project workspace tools

Excited to get started!

Best,
[Your Name]
```

**Action items after confirmation:**
- Mark invoice as PAID in tracking spreadsheet
- Add client to project management tools
- Schedule kickoff meeting
- Begin project setup (repo, environments, etc.)
- Update CRM/project status to "Active"

---

## Step 4: Payment Reminder Process (If Not Paid on Time)

### Day 1-3 After Due Date: Friendly Reminder

```
Subject: Friendly Reminder: Invoice [#INV-2025-001] Due [Date]

Hi [Client Name],

I wanted to send a quick reminder that Invoice #INV-2025-001 for $3,600
was due on [Date].

I know things get busy, so I wanted to make sure this didn't get lost
in the shuffle.

Payment methods (if you need the details again):
- Bank transfer: [details in original invoice]
- Credit card: [stripe link]
- PayPal: [email or link]

Please let me know if:
- Payment has already been sent (sometimes there's a delay in processing)
- You have any questions about the invoice
- You need alternative payment arrangements

I'm ready to start Phase 0 as soon as payment clears!

Best,
[Your Name]
```

**Tone:** Friendly, assume good intent, offer help

---

### Day 7 After Due Date: Firm Reminder

```
Subject: OVERDUE: Invoice [#INV-2025-001] - Action Required

Hi [Client Name],

Invoice #INV-2025-001 for $3,600 is now 7 days overdue (due date: [Date]).

Per our SOW Section 3.3, late payments accrue interest at 1.5% per month
and I cannot begin work until payment is received.

PLEASE TAKE ACTION:
If payment has been sent:
- Reply with payment confirmation/receipt
- Include date and method of payment

If payment has not been sent:
- Please submit payment today using one of the methods below
- Let me know expected payment date

If there's an issue with the invoice or payment:
- Let's discuss so we can resolve quickly

PAYMENT METHODS:
[Include methods again for convenience]

NEXT STEPS:
- If payment not received within 7 days (by [Date]), I'll need to
  release your project slot to other clients
- We can reschedule when payment is received, subject to availability

I want to start your project, but I need payment to do so. Please respond
today so we can move forward.

Best,
[Your Name]
[Phone number]
```

**Tone:** Firm but professional, reference SOW terms, create urgency

---

### Day 14 After Due Date: Final Notice

```
Subject: FINAL NOTICE: Invoice [#INV-2025-001] - SOW Termination Pending

Hi [Client Name],

Invoice #INV-2025-001 for $3,600 is now 14 days overdue.

Per SOW-2025-001 Section 8.3 (Termination for Cause), non-payment beyond
14 days constitutes material breach allowing immediate termination.

FINAL NOTICE:
If payment is not received by [Date - 3 days from now], I will terminate
the SOW and release your project slot.

AMOUNT DUE:
- Original invoice: $3,600.00
- Late interest (1.5% × 14 days): $21.00
- Total due: $3,621.00

TO AVOID TERMINATION:
- Submit full payment by [Date]
- Reply to this email confirming payment date
- Call me at [Phone] to discuss payment arrangements

I want to work with you, but I cannot hold project slots without payment.
Please respond urgently.

Best,
[Your Name]
[Phone]
```

**Tone:** Very firm, legal language, clear deadline, final chance

---

### Day 17+ After Due Date: Terminate SOW

```
Subject: SOW Termination - Invoice [#INV-2025-001] Unpaid

Hi [Client Name],

I have not received payment for Invoice #INV-2025-001 ($3,600) which is
now [X] days overdue despite multiple reminders.

Per SOW-2025-001 Section 8.3, I am terminating the agreement effective
immediately due to non-payment.

TERMINATION EFFECTS:
- SOW is null and void
- No work will be performed
- Your project slot has been released
- Amount remains due: $3,621.00 (including late fees)

COLLECTIONS:
If payment is not received within 30 days, the outstanding amount will
be referred to collections and you will be responsible for all collection
costs including attorney fees per SOW Section 3.3.

FUTURE WORK:
If you'd like to work together in the future, outstanding balance must
be paid in full and 100% upfront payment will be required for new projects.

I'm disappointed this didn't work out. If payment is sent before collections
referral, please notify me immediately.

[Your Name]

---
This is a business communication regarding payment for professional services.
```

**Tone:** Strictly business, no emotion, state facts, mention collections

**Follow-through:**
- Mark invoice as UNCOLLECTIBLE in tracking spreadsheet
- Add client to "Do Not Work With" list
- Wait 30 days, then refer to collections if unpaid
- Consider small claims court for larger amounts (>$5,000)

---

## Step 5: What If Client Says They Can't Pay?

### Option A: Payment Plan (For Good Clients)

```
Subject: Re: Payment Concern - [Project Name]

Hi [Client Name],

I understand you're experiencing a temporary cash flow issue. I want to
work with you to find a solution.

PAYMENT PLAN OPTION:
- 50% ($1,800) due immediately to reserve project slot
- 50% ($1,800) due in [14] days (by [Date])
- 2% late fee waived if both payments received on schedule
- Phase 0 begins after first payment received

This allows you to spread the cost while ensuring I can start the project.

ALTERNATIVE:
If this timeline doesn't work, we can pause and reschedule the project
when your budget is available. No hard feelings - business timing doesn't
always align.

Please let me know which option works for you, or suggest an alternative
payment schedule if neither of these work.

Best,
[Your Name]
```

**When to offer:**
- Established client relationship
- Client has good history of communication
- Client proactively disclosed issue (didn't ghost)
- Amount is significant enough to negotiate
- You believe client is acting in good faith

**When NOT to offer:**
- Brand new client with no track record
- Client has been unresponsive until now
- Client has history of payment issues
- Your gut says this will end badly

---

### Option B: Delayed Start (Defer to When Budget Available)

```
Subject: Re: Payment Concern - Rescheduling [Project Name]

Hi [Client Name],

I appreciate you letting me know about the budget situation upfront.

Rather than start the project now and create payment stress, let's
reschedule for when your budget is available. This ensures:
- You can pay comfortably without financial strain
- I can dedicate proper focus without payment concerns
- We both start on a positive, professional footing

NEXT STEPS:
1. Let me know when you expect budget to be available
2. I'll check my availability for that timeframe
3. We'll re-confirm SOW terms (may need minor updates if timing shifts significantly)
4. When ready, we'll execute new SOW and start fresh

No penalty for delaying - I'd rather work together when the timing is
right for both of us.

Stay in touch and let me know when you're ready to move forward!

Best,
[Your Name]
```

**When to offer:**
- Client is transparent about situation
- Project timing is somewhat flexible
- You have other projects to fill the gap
- Long-term relationship potential

---

### Option C: Terminate Gracefully (Cut Losses)

```
Subject: Re: Payment Concern - SOW Termination

Hi [Client Name],

I understand you're unable to make the deposit payment at this time.

Unfortunately, without payment I cannot begin the project or hold your
project slot. Per our SOW Section 8.2, I'm terminating the agreement
effective immediately.

There's no penalty for termination - the SOW simply becomes null and void.

If your situation changes in the future and you'd like to work together,
please reach out and we can discuss a new engagement.

I wish you the best with your project!

[Your Name]
```

**When to use:**
- Client shows red flags (vague, evasive, history of issues)
- Project is low value and not worth negotiation
- Your gut says this won't end well
- Client expects you to work for free while they "find budget"

---

## Payment Method Best Practices

### Bank Transfer / ACH (Recommended)

**Pros:**
- No fees for you
- Direct to your account
- Professional
- Works for large amounts

**Cons:**
- Requires sharing bank info
- 1-3 day clearing time
- International transfers expensive

**Best for:** Domestic clients, larger amounts (>$5,000)

---

### Stripe (Recommended for Cards)

**Pros:**
- Professional invoicing
- Card + ACH support
- Automatic payment reminders
- 2.9% + $0.30 per transaction (US cards)
- Instant notification when paid
- Integrates with QuickBooks

**Cons:**
- Fees (but can pass to client)
- Chargeback risk (rare for B2B)

**Best for:** Most clients, any amount

**Setup:** https://stripe.com/invoicing

---

### PayPal

**Pros:**
- Widely recognized
- International support
- Buyer/seller protection

**Cons:**
- Higher fees (3.5% + $0.49)
- Occasional account holds
- Disputes favor buyers

**Best for:** International clients, small amounts (<$5,000)

---

### Wire Transfer (For Large Amounts)

**Pros:**
- Secure for large amounts
- Fast (same day)
- Harder to reverse

**Cons:**
- Expensive ($15-45 fee)
- Requires providing full bank details

**Best for:** International clients, amounts >$25,000

---

### Cryptocurrency (Use Caution)

**Pros:**
- Fast international transfers
- Low fees
- No chargebacks

**Cons:**
- Volatile (price changes during transfer)
- Tax complexity
- Not widely used by businesses
- Harder to convert to USD

**Best for:** Crypto-native clients, international, clients who prefer privacy

**Recommendation:** If accepting crypto, use payment processor like BitPay or Coinbase Commerce that converts to USD immediately

---

## Red Flags: When NOT to Start Work

Even if "payment sent," DO NOT start work if:

### Red Flag 1: "Payment is processing, start now and it'll clear in a few days"

**Response:**
"I appreciate the urgency, but per our SOW I can't begin until payment clears. This protects both of us. Usually takes 1-3 business days. As soon as it hits my account, I'll start immediately!"

---

### Red Flag 2: "Can you just start and I'll pay at the end?"

**Response:**
"I understand that would be more convenient, but that's not how professional services work. The deposit reserves your project slot and covers my initial time investment. Would you like to discuss payment plan options?"

---

### Red Flag 3: Check payment (personal check, especially for new clients)

**Why risky:**
- Can bounce after you've started work
- Clearing time can be 5-10 days
- Stop payment can be issued

**Response:**
"I don't accept personal checks for new client relationships. Can you pay via ACH, card, or wire transfer? These clear faster and are more secure for both of us."

**Exception:** Established clients with good history, or corporate checks

---

### Red Flag 4: "I'll pay milestone 1 + milestone 2 together later"

**Response:**
"The payment schedule in our SOW is designed to align payments with project progress. Combining milestones changes that alignment and creates risk. Let's stick to the agreed schedule. If there's a specific concern about the payment schedule, let's discuss and potentially adjust the SOW."

---

### Red Flag 5: "My business partner will pay you"

**Who is your client?** If SOW is with Company A but Person B is paying:

**Response:**
"Our SOW is with [Company A]. If payment is coming from a different entity, I'll need:
1. Written authorization from [Company A] that [Person B] is authorized to pay
2. Updated SOW signed by [Person B/Company B] OR
3. Payment from [Company A] directly

This ensures there's no confusion about who the client is and who owns the work product."

---

## Common Payment Issues and Solutions

### Issue 1: "I sent payment but you didn't receive it"

**Troubleshooting:**
1. Ask for payment confirmation (screenshot, receipt, transaction ID)
2. Check date payment was sent (may still be in transit)
3. Check payment method used (did they use right account?)
4. Check if they sent to wrong email/account
5. Contact payment processor (Stripe, PayPal) to check for pending payments

**If payment actually sent to wrong place:**
- Client must request refund from recipient
- Client resubmits payment to correct account
- You wait for correct payment before starting

**Don't start work during troubleshooting.**

---

### Issue 2: "Can I pay in [foreign currency]?"

**Decision factors:**
- Currency conversion fees (typically 3-5%)
- Exchange rate volatility
- Your comfort with foreign currency

**Recommended Response:**
"I typically price in USD to avoid exchange rate risk. Options:
1. You pay in USD (your bank handles conversion)
2. I can re-price in [currency] with [X]% buffer for currency risk
3. Use Wise (TransferWise) for lower conversion fees

Which works best for you?"

---

### Issue 3: "Company policy requires Net 30 payment terms"

**If you're willing to accommodate:**
"I can offer Net 30 for Phase 1+ payments, but the initial deposit must be paid upfront within 7 days to reserve project slot. This is non-negotiable for new client relationships.

After we've established a payment history, we can discuss Net 30 for future projects."

**If you're NOT willing:**
"I understand that's your standard policy, but I'm a small business and can't finance large corporations. My standard terms are 7 days, which is industry standard for professional services.

If Net 30 is required, we may not be a good fit for this engagement."

---

## Deposit Collection Checklist

**After SOW signed:**
- [ ] Create invoice within 24 hours
- [ ] Send invoice with payment instructions
- [ ] Specify all payment methods accepted
- [ ] State clearly: work begins only after payment clears
- [ ] Add invoice to tracking spreadsheet
- [ ] Set calendar reminder for due date
- [ ] Set calendar reminder for due date + 7 days (first follow-up)

**When payment received:**
- [ ] Verify payment cleared (not just "pending")
- [ ] Match payment to invoice
- [ ] Send payment confirmation email within 24 hours
- [ ] Mark invoice PAID in tracking spreadsheet
- [ ] Grant client access to project tools
- [ ] Schedule kickoff meeting
- [ ] Begin project setup
- [ ] Update CRM/project status to Active

**If payment not received by due date:**
- [ ] Day 1-3: Send friendly reminder
- [ ] Day 7: Send firm reminder with consequences
- [ ] Day 14: Send final notice referencing SOW termination clause
- [ ] Day 17+: Terminate SOW, add to collections queue

**Throughout process:**
- [ ] Remain professional and courteous
- [ ] Reference SOW terms (not personal policy)
- [ ] Keep all communication in writing
- [ ] Trust your gut about red flags
- [ ] NEVER start work without payment clearing

---

## Key Principles

1. **Payment MUST clear before work starts** - No exceptions for new clients
2. **Be friendly but firm** - It's business, not personal
3. **Reference SOW terms** - Not your policy, but mutual agreement
4. **Make payment easy** - Offer multiple methods
5. **Follow up promptly** - Don't let overdue invoices linger
6. **Trust your gut** - Red flags are red flags for a reason
7. **Don't work for free** - Your time is valuable
8. **Professional always** - Even when terminating for non-payment

**Remember:** Collecting the deposit is not just about the money—it's about establishing a professional, respectful working relationship. Clients who pay promptly are clients who respect your time and expertise.
