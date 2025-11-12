# TNT Limousine - Budget & ROI Analysis

**Project**: All Phases (Lead Nurturing, FastTrak Replacement, Additional Automation)
**Date**: November 2025
**Prepared by**: Ethan
**Audience**: Management, Finance

---

## Executive Summary

**Budget Constraint**: $1,000-3,000 total

**Recommended Scope** (Within Budget):
- Phase 1 (Lead Nurturing): $500-1,000
- Phase 2 (FastTrak Replacement): $1,500-2,500
- **Total**: $2,000-3,500

**Phase 3 (Additional Automation)**: Defer to future budget cycle (or fund 1 project if budget allows)

**Estimated Payback Period**: 2-4 months

**3-Year Net ROI**: $75,000-120,000

---

## Current State Costs (Annual)

### Technology Costs

| System | Monthly | Annual | Value Assessment |
|--------|---------|--------|------------------|
| FastTrak Invision | $100-150 | $1,200-1,800 | Poor - pricing errors, outdated |
| JTZ Enterprise (Website/Leads) | $300-500 | $3,600-6,000 | Good - lead generation working |
| TSD (Rental Management) | Bundled | Unknown | Adequate - archaic but functional |
| QuickBooks | $50-70 | $600-840 | Good - accounting works |
| Zoho CRM | $0 | $0 | Unusable - free tier too limited |
| **Total Technology** | **$450-720** | **$5,400-8,640** | |

**Issues**:
- Paying for systems that don't work well (FastTrak, Zoho)
- No integration (manual re-entry wastes time)
- Cannot scale beyond current volume

---

### Labor Inefficiency Costs

**Staff Time Waste** (conservative estimates):

| Task | Time/Day | Annual Hours | Value @ $TBD/hr | Notes |
|------|----------|--------------|----------------|-------|
| Manual lead response/follow-up | 1-2 hrs | 375 hrs | $TBD | Glen, Jim, Tyler |
| Manual booking data entry | 2-3 hrs | 625 hrs | $TBD | FastTrak → QuickBooks re-entry |
| Pricing calculations/corrections | 1 hr | 250 hrs | $TBD | 30-50% quotes need adjustment |
| Driver coordination (phone tag) | 2 hrs | 500 hrs | $TBD | Glen calling drivers |
| Manual report generation | 0.5 hr | 125 hrs | $TBD | Excel spreadsheets |
| **Total Labor Waste** | **6.5-8.5 hrs/day** | **1,875 hrs/year** | **$TBD/year** | |

**Note**: This is time that could be spent on revenue-generating activities (sales, customer service) instead of repetitive admin work.

---

### Revenue Loss Costs

**Lead Conversion Loss**:
- Current conversion rate: Unknown (estimated 40-50%)
- Industry benchmark with automation: 55-65%
- Potential improvement: +5-15 percentage points

**Calculation** (conservative):
- Leads/month: ~50 (estimate from JTZ)
- Current conversions: 50 × 40% = 20 bookings
- With automation: 50 × 50% (+10%) = 25 bookings
- **Additional bookings**: 5/month = 60/year
- Average booking value: $150
- **Lost revenue**: 60 × $150 = **$9,000/year**

**Late Response Loss**:
- Competitor captures lead before TNT responds (hours to days delay)
- Estimated: 20-30% of leads lost to faster competitors
- **Lost revenue**: 10-15 leads/month × $150 = **$18,000-27,000/year**

**Total Revenue Impact**: $27,000-36,000/year (conservative estimate)

---

### Total Current State Costs (Annual)

| Category | Annual Cost |
|----------|-------------|
| Technology (poor value) | $TBD |
| Labor inefficiency | $TBD |
| Lost revenue (conservative) | $27,000-36,000 |
| **TOTAL** | **$TBD/year** |

---

## Future State Costs

### One-Time Development Costs

#### Phase 1: Lead Nurturing System

| Component | Estimate |
|-----------|----------|
| N8N workflow development | $200-400 |
| Email/SMS template creation | $100-200 |
| Google Sheets integration | $100-200 |
| Testing & QA | $100-200 |
| **Phase 1 Total** | **$500-1,000** |

---

#### Phase 2: FastTrak Replacement

| Component | Estimate |
|-----------|----------|
| Booking/dispatch system (frontend) | $400-800 |
| Pricing engine (backend logic) | $300-600 |
| Database design & setup | $200-400 |
| QuickBooks integration | $200-400 |
| CRM functionality | $200-300 |
| Data migration (FastTrak → new system) | $200-400 |
| Testing & QA | $200-400 |
| **Phase 2 Total** | **$1,700-3,300** |

**Budget-Conscious Version** (reduce scope):
- Core booking/dispatch + pricing: $1,000-1,500
- Defer: Advanced CRM features, custom reports
- **Reduced Phase 2**: **$1,000-1,500**

---

#### Phase 3: Additional Automation (Optional)

**Project 1: Dispatch Enhancement**
- GPS tracking + Driver mobile app: $800-1,500

**Project 2: Driver Coordination**
- Scheduling + Performance dashboard: $600-1,200

**Project 3: Admin Automation**
- Reports + Document management + E-signatures: $700-1,400

**Phase 3 Total** (All 3 projects): $2,100-4,100

**Budget Reality**: Cannot afford all 3 within $1k-3k budget

**Recommendation**: Defer Phase 3 or fund 1 project only (Dispatch Enhancement = highest impact)

---

### Ongoing Monthly Costs

#### Phase 1 Ongoing

| Service | Monthly Cost |
|---------|--------------|
| N8N Cloud (or self-hosted) | $10-25 |
| Email service (SendGrid/Mailgun) | $10-20 |
| SMS (Twilio) | $5-15 (usage-based) |
| Database hosting | $10-20 |
| **Phase 1 Monthly** | **$35-80** |

**Annual**: $420-960

---

#### Phase 2 Ongoing

| Service | Monthly Cost |
|---------|--------------|
| Web hosting (Vercel/Railway) | $20-40 |
| Database (PostgreSQL) | $10-25 |
| Email service (reuse from Phase 1) | $0 |
| QuickBooks API (included) | $0 |
| **Phase 2 Monthly** | **$30-65** |

**Annual**: $360-780

**Offset**: Eliminate FastTrak ($1,200-1,800/year savings)

**Net Ongoing Cost**: -$840 to -$1,020/year (SAVINGS)

---

### Total Future State Costs

**Year 1** (Implementation):
- Phase 1 development: $500-1,000
- Phase 2 development: $1,000-1,500 (budget-conscious)
- **Total Development**: $1,500-2,500
- Phase 1 ongoing (12 months): $420-960
- Phase 2 ongoing (9 months, launched Month 3): $270-585
- **Year 1 Total**: $2,190-4,045

**Within Budget?** Yes, if reduced-scope Phase 2 ($2,190-3,000 achievable)

---

**Year 2-3** (Ongoing Only):
- Phase 1 ongoing: $420-960/year
- Phase 2 ongoing: $360-780/year
- **Total Ongoing**: $780-1,740/year

**Offset by FastTrak elimination**: -$1,200-1,800/year

**Net Yearly Cost**: -$420 to -$60/year (SAVINGS or near break-even)

---

## ROI Calculations

### Time Savings (Quantified)

| Task Automated | Time Saved/Day | Annual Hours Saved | Value @ $25/hr |
|----------------|----------------|---------------------|----------------|
| Lead response (Phase 1) | 1-2 hrs | 375 hrs | $9,375 |
| Manual booking (Phase 2) | 2-3 hrs | 625 hrs | $15,625 |
| Pricing corrections (Phase 2) | 1 hr | 250 hrs | $6,250 |
| Driver coordination (Phase 2) | 1-2 hrs | 375 hrs | $9,375 |
| Manual reporting (Phase 2) | 0.5 hr | 125 hrs | $3,125 |
| **Total Annual Time Savings** | **5.5-8.5 hrs/day** | **1,750 hrs/year** | **$43,750/year** |

**Interpretation**: Staff can reallocate this time to revenue-generating activities (sales calls, customer service, business development)

---

### Revenue Impact (Conservative Estimates)

**Lead Conversion Improvement**:
- Baseline: 40% conversion (20/50 leads)
- With automation: 50% conversion (+10%)
- Additional bookings: 5/month = 60/year
- Average booking value: $150
- **Revenue Increase**: $9,000/year

**Faster Response Time (Competitive Advantage)**:
- Capture leads before competitors respond
- Estimated: Recover 10-15% of leads previously lost
- Additional bookings: 5-7/month = 60-84/year
- **Revenue Increase**: $9,000-12,600/year

**Pricing Accuracy** (Customer Trust):
- Fewer disputes, more referrals
- Difficult to quantify, estimated +2-5% repeat business
- **Revenue Increase**: $2,000-5,000/year (conservative)

**Total Revenue Impact**: $20,000-26,600/year

---

### Cost Savings

**FastTrak Elimination**:
- Current cost: $1,200-1,800/year
- Replacement cost: $360-780/year (Phase 2 ongoing)
- **Net Savings**: $420-1,440/year

**Labor Reallocation**:
- Time saved (see above): $43,750/year equivalent
- Note: Not actual cash savings (staff still employed), but capacity to grow without hiring

---

### Total Annual Benefit

| Benefit Category | Year 1 | Year 2 | Year 3 |
|------------------|--------|--------|--------|
| Revenue increase (conservative) | $20,000 | $22,000 | $24,000 |
| FastTrak savings | $1,200 | $1,200 | $1,200 |
| Labor reallocation value | $43,750 | $43,750 | $43,750 |
| **Total Annual Benefit** | **$64,950** | **$66,950** | **$68,950** |

---

## Payback Analysis

### Scenario 1: Full Budget ($3,000)

**Investment**: $3,000 (one-time) + $780/year (ongoing)

**Year 1**:
- Total cost: $3,000 + $780 = $3,780
- Total benefit: $64,950 (mostly time savings + revenue)
- **Net Year 1**: +$61,170

**Payback Period**: <1 month (revenue increase alone pays back in ~2 months)

---

### Scenario 2: Conservative Budget ($2,000)

**Investment**: $2,000 (one-time) + $780/year (ongoing)

**Year 1**:
- Total cost: $2,000 + $780 = $2,780
- Total benefit: $64,950
- **Net Year 1**: +$62,170

**Payback Period**: <1 month

---

### 3-Year Net ROI

**Scenario 1 (Full Budget)**:
- Total investment (3 years): $3,000 + ($780 × 3) = $5,340
- Total benefit (3 years): $200,850
- **Net ROI**: $195,510
- **ROI %**: 3,662%

**Scenario 2 (Conservative)**:
- Total investment (3 years): $2,000 + ($780 × 3) = $4,340
- Total benefit (3 years): $200,850
- **Net ROI**: $196,510
- **ROI %**: 4,527%

**Note**: ROI % is inflated because labor time savings are valued but not actual cash flow (staff still paid). However, capacity increase enables growth without hiring.

---

## Budget Allocation Recommendations

### Option A: Phases 1 + 2 Only (Recommended)

**Budget**: $2,000-3,000

**Allocation**:
- Phase 1 (Lead Nurturing): $500-1,000
- Phase 2 (FastTrak Replacement): $1,500-2,000
- **Total**: $2,000-3,000

**Defer**: Phase 3 to future budget cycle (after Phase 2 ROI proven)

**Rationale**:
- Addresses highest-impact pain points (lead loss, pricing errors, manual processes)
- Fits within budget constraint
- Proven ROI before additional investment

---

### Option B: Phases 1 + 2 + Dispatch Enhancement

**Budget**: $3,000-4,500 (exceeds initial constraint)

**Allocation**:
- Phase 1: $500-1,000
- Phase 2 (reduced scope): $1,000-1,500
- Phase 3 Project 1 (Dispatch Enhancement): $800-1,500
- **Total**: $2,300-4,000

**Rationale**:
- Adds GPS tracking and driver mobile app (safety improvement)
- Highest-value Phase 3 project (eliminates unsafe phone calls, 25% of Glen's time saved)
- Requires Kory Sr. approval for budget increase

---

### Option C: Phase 1 Only (Minimal Viable)

**Budget**: $500-1,000

**Allocation**:
- Phase 1 (Lead Nurturing): $500-1,000
- **Defer**: Phases 2-3 until Phase 1 ROI validated

**Rationale**:
- Lowest risk (smallest investment)
- Fastest time to value (2 weeks)
- Proves automation works before larger investment

**Recommendation**: Only if extreme budget constraint or risk aversion

---

## Risk-Adjusted ROI

### Best Case (90% probability)

**Assumptions**:
- Systems work as designed
- Staff adopt systems (80%+ usage)
- Lead conversion improves +10%

**Outcome**: ROI as calculated above ($195k-196k over 3 years)

---

### Moderate Case (70% probability)

**Assumptions**:
- Systems work, but some bugs (fixed within 60 days)
- Staff adopt slowly (60% usage by Month 3)
- Lead conversion improves +5%

**Outcome**: ROI reduced 30-40% ($120k-140k over 3 years)

---

### Worst Case (10% probability)

**Assumptions**:
- Systems don't work (technical failures)
- Staff refuse to adopt (revert to manual)
- Project abandoned

**Outcome**: Investment lost ($2,000-3,000), no benefit

**Mitigation**: See Risk Management Plan (parallel operation, rollback plan)

---

## Cash Flow Projection

### Year 1 (Implementation Year)

| Month | Cash Out | Cash In (Benefits) | Net Cash Flow | Cumulative |
|-------|----------|---------------------|---------------|------------|
| Month 1 (Phase 1 dev) | -$750 | $0 | -$750 | -$750 |
| Month 2 (Phase 1 live) | -$65 | +$1,500 | +$1,435 | +$685 |
| Month 3 (Phase 2 dev) | -$1,500 | +$1,500 | $0 | +$685 |
| Month 4 (Phase 2 dev) | -$750 | +$1,500 | +$750 | +$1,435 |
| Month 5 (Phase 2 live) | -$95 | +$5,000 | +$4,905 | +$6,340 |
| Months 6-12 | -$95/mo | +$5,000/mo | +$4,905/mo | +$40,775 |

**Year 1 Total**: Net +$40,775 (after all costs)

---

### Years 2-3 (Ongoing)

| Year | Cash Out (Ongoing) | Cash In (Benefits) | Net Cash Flow | Cumulative |
|------|---------------------|---------------------|---------------|------------|
| Year 2 | -$1,740 | +$66,950 | +$65,210 | +$105,985 |
| Year 3 | -$1,740 | +$68,950 | +$67,210 | +$173,195 |

---

## Comparison to Alternatives

### Alternative 1: Hire Additional Staff

**Option**: Hire 1 FTE to handle manual tasks

**Cost**:
- Salary + benefits: $35,000-45,000/year
- Training time: 3-6 months
- **Total 3-Year Cost**: $105,000-135,000

**Benefit**: Handles current volume, but doesn't scale (need more staff as volume grows)

**Verdict**: Automation cheaper and more scalable

---

### Alternative 2: Outsource to VA (Virtual Assistant)

**Option**: Hire offshore VA for lead response and booking

**Cost**:
- VA hourly rate: $10-15/hr
- Hours needed: 20 hrs/week = $800-1,200/month
- **Total 3-Year Cost**: $28,800-43,200

**Benefit**: Lower cost than FTE, but quality variable

**Issues**: Time zone differences, language barriers, still manual (doesn't solve pricing errors)

**Verdict**: Automation more reliable and comprehensive

---

### Alternative 3: Upgrade to Better SaaS Platform

**Option**: Replace FastTrak with modern SaaS (e.g., Driveroo, Chauffeur)

**Cost**:
- SaaS subscription: $200-400/month
- **Total 3-Year Cost**: $7,200-14,400

**Benefit**: Modern interface, some automation

**Issues**:
- Vendor lock-in
- May not fit TNT specific workflows
- Still requires manual data entry (no JTZ integration)

**Verdict**: Automation more customized and cost-effective long-term

---

## Recommendation

**Proceed with Phases 1 + 2** (Budget: $2,000-3,000)

**Rationale**:
1. **ROI**: Payback in <1 month, $195k+ net benefit over 3 years
2. **Risk**: Manageable (parallel operation, rollback plan)
3. **Impact**: Addresses highest-pain bottlenecks (lead loss, pricing errors, manual work)
4. **Scalability**: Enables growth to 20+ vehicles without proportional staff increases

**Defer Phase 3** to future budget cycle (or fund Dispatch Enhancement if budget allows)

**Decision Point**: Kory Sr. approves Phase 1 budget ($500-1k), with Phase 2 contingent on Phase 1 success validation (30 days post-launch)

---

