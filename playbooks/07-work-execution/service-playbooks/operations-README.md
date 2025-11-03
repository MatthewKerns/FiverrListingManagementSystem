# Operations Frameworks & Templates

**Purpose:** Internal operational guides and deliverable templates for all P0 Fiverr listings.

**Last Updated:** 2025-10-26

---

## Directory Structure

```
playbooks/07-work-execution/service-playbooks/
├── README.md (this file)
├── production-readiness-audit/
│   ├── FRAMEWORK.md          # 8-area checklist, scoring, red flags
│   └── REPORT_TEMPLATE.md    # Client deliverable format
├── code-refactoring/
│   ├── FRAMEWORK.md          # Assessment checklist, refactoring patterns
│   └── REPORT_TEMPLATE.md    # Before/after analysis format
├── clerk-convex-auth/
│   ├── FRAMEWORK.md          # Integration checklist, security validation
│   └── DELIVERABLE_TEMPLATE.md  # Implementation guide format
└── aws-setup/
    ├── FRAMEWORK.md          # Infrastructure checklist, cost optimization
    └── DELIVERABLE_TEMPLATE.md  # IaC + documentation format
```

---

## Purpose of Each Document Type

### FRAMEWORK.md (Internal Operational Guide)
**Who uses it:** You (the service provider)
**When:** During service execution
**Contents:**
- Step-by-step checklists
- Quality standards
- Red flags to watch for
- Tech stack-specific considerations
- Time estimates
- Best practices

### REPORT_TEMPLATE.md or DELIVERABLE_TEMPLATE.md (Client Deliverable)
**Who uses it:** Client receives this
**When:** Upon service completion
**Contents:**
- Executive summary
- Technical findings
- Recommendations
- Implementation guidance
- Code samples or configurations
- Next steps

---

## Using These Frameworks

### For Consulting Services (Production Readiness Audit)
1. **Before Order:** Review FRAMEWORK.md to refresh methodology
2. **During Execution:** Work through checklist systematically
3. **Delivery:** Fill in REPORT_TEMPLATE.md with findings
4. **Follow-Up:** Reference framework for client questions

### For Development Services (Code Refactoring, AWS Setup, Clerk Auth)
1. **Before Order:** Review FRAMEWORK.md for quality checklist
2. **During Execution:** Follow framework to ensure completeness
3. **Delivery:** Use DELIVERABLE_TEMPLATE.md structure for documentation
4. **Quality Check:** Verify all framework checklist items completed

---

## Quality Assurance

**Before Delivering ANY Service:**
- [ ] All framework checklist items completed
- [ ] Deliverable follows template structure
- [ ] Client-specific (not generic template language)
- [ ] Typos/grammar checked
- [ ] Screenshots/evidence included where relevant
- [ ] Effort estimates accurate
- [ ] Next steps clear

---

## Continuous Improvement

**After Each Order:**
- Update framework with new learnings
- Add tech stack-specific considerations discovered
- Refine time estimates based on actual time spent
- Document new red flags or patterns

**Monthly Review:**
- Which framework sections are most valuable?
- What's missing from templates?
- Client feedback on deliverables?
- Update version numbers

---

## Framework & Template Versions

| Service | Framework Version | Template Version | Last Updated |
|---------|-------------------|------------------|--------------|
| Production Readiness Audit | v1.0 | v1.0 | 2025-10-26 |
| Code Refactoring | v1.0 | v1.0 | 2025-10-26 |
| Clerk + Convex Auth | v1.0 | v1.0 | 2025-10-26 |
| AWS Setup | v1.0 | v1.0 | 2025-10-26 |

---

## Cross-Reference to Listings

- **Production Readiness Audit:** `listings/p0-priority/consulting/draft/production-readiness-audit/`
- **Code Refactoring:** `listings/p0-priority/development/draft/code-refactoring-vibe-cleanup/`
- **Clerk + Convex Auth:** `listings/p0-priority/development/draft/clerk-convex-auth/`
- **AWS Setup:** `listings/p0-priority/development/draft/aws-service-setup/`

---

**Note:** These frameworks are internal tools. Do NOT share raw frameworks with clients - only the completed deliverable templates.
