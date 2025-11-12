# TNT Limousine - Risk Management Plan

**Project**: All Phases (Lead Nurturing, FastTrak Replacement, Additional Automation)
**Date**: November 2025
**Prepared by**: Ethan
**Audience**: Management, Implementation Team

---

## Overview

This document identifies risks across all project phases and provides mitigation strategies. Risks are categorized by severity and probability, with assigned owners responsible for monitoring and response.

**Risk Matrix**:
```
                    PROBABILITY
                Low      Medium    High
         ┌─────────────────────────────┐
    High │ Monitor  │ Mitigate │ URGENT │
SEVERITY │─────────────────────────────│
  Medium │ Monitor  │ Mitigate │ Plan   │
         │─────────────────────────────│
    Low  │ Accept   │ Monitor  │ Plan   │
         └─────────────────────────────┘
```

---

## Risk 1: "Vibe Coding" - Systems Don't Function As Designed

**Category**: Technical Risk

**Severity**: HIGH

**Probability**: MEDIUM

**Description**: Systems built but don't work correctly due to insufficient testing, incorrect assumptions, or technical errors. Examples:
- Lead nurturing sends emails but parsing JTZ data fails
- Pricing engine calculations incorrect (30-50% still need manual adjustment)
- QuickBooks integration creates duplicate invoices
- GPS tracking has 50+ meter errors making assignment suggestions useless

**Impact**:
- Wasted investment ($1k-3k spent, no value)
- Operational disruption (broken processes worse than manual)
- Staff trust erosion ("I told you automation wouldn't work")
- Reputational damage if customer-facing errors (wrong pricing, missed bookings)

**Root Causes**:
- Inadequate testing before go-live
- Misunderstood requirements (what Glen described ≠ what was built)
- Edge cases not handled (unusual customer scenarios)
- Integration failures (APIs change, credentials expire)

---

### Mitigation Strategy

**Before Development**:
1. **Requirements Validation**:
   - Glen reviews mockups/wireframes and demos
   - Sample data provided (real JTZ emails, actual bookings)
   - Success criteria written explicitly (e.g., "Pricing accurate within $5 for 95% of quotes")

2. **Phased Approach**:
   - Build incrementally (not all at once)
   - Validate each component before next
   - Decision gates between phases (see Phase Gate Checklist doc)

**During Development**:
3. **Test-Driven Development**:
   - Write tests for critical functions (pricing calculations, email parsing)
   - Automated testing where possible
   - Manual testing with real TNT data

4. **Parallel Operation**:
   - New system runs alongside old (FastTrak, manual processes) for 2-4 weeks
   - Compare outputs (automated quote vs. manual quote - should match)
   - Fix discrepancies before cutover

**After Launch**:
5. **Monitoring & Alerts**:
   - Error logging (all failures captured)
   - Daily health checks (system uptime, process completion rates)
   - Alert Sperry if critical error detected

6. **Rapid Response**:
   - Sperry available first 30 days for bug fixes (<24 hour turnaround)
   - Rollback plan ready (revert to manual if system broken)

---

### Contingency Plan

**If system fails at launch**:
1. **Immediate**: Revert to manual processes (FastTrak, phone calls, Excel)
2. **Day 1-3**: Root cause analysis (what broke? why?)
3. **Day 4-7**: Fix critical issues, test again
4. **Week 2**: Re-launch if fixes successful, or pause project for deeper review

**If fixes don't work**:
- Escalate to Kory Sr. for go/no-go decision
- Options: Continue with reduced scope, defer project, or cancel
- Refund discussion if appropriate (Sperry goodwill basis)

---

### Risk Owner

**Primary**: Sperry (responsible for system quality)

**Secondary**: Glen (validates functionality against real operations)

---

### Monitoring Approach

**Pre-Launch**:
- Weekly: Review test results with Glen
- Identify: Any failed tests, open bugs, unresolved questions

**Post-Launch (First 30 Days)**:
- Daily: Error log review (Sperry)
- Weekly: Success metrics vs. targets (Glen + Sperry)
- Bi-weekly: Stakeholder check-in (Kory Sr., Glen, Sperry)

**Ongoing**:
- Monthly: System health report (uptime, errors, performance)

---

## Risk 2: "Systems Get Ignored" - Staff Resistance & Non-Adoption

**Category**: Change Management Risk

**Severity**: HIGH

**Probability**: MEDIUM-HIGH

**Description**: Systems built and working, but staff don't use them. Examples:
- Lead nurturing system active, but Glen still manually responds (old habit)
- Booking system available, but Jim keeps using FastTrak ("I know how it works")
- Driver mobile app installed, but drivers call dispatch instead (ignoring app)

**Impact**:
- Zero ROI (investment wasted if not used)
- Dual systems burden (staff maintain both old and new)
- Project failure despite technical success
- Reinforces "automation doesn't work here" belief

**Root Causes**:
- **LOW tech comfort**: Staff intimidated by new interfaces
- **Habit inertia**: "We've always done it this way"
- **Training inadequacy**: Shown once, forgot how to use
- **Perceived complexity**: New system feels harder than old manual process
- **Fear of mistakes**: "What if I break something?"
- **Lack of incentive**: No consequences for ignoring new system

---

### Mitigation Strategy

**Design for Simplicity** (Proactive):
1. **Extreme UI Simplicity**:
   - Large buttons, minimal screens
   - One task per screen (not multi-step workflows)
   - Visual cues (icons, colors) for LOW tech users
   - Tooltips and inline help

2. **Make New System Easier Than Old**:
   - Example: Automated lead response (zero effort) vs. manual copy-paste (10 min effort)
   - Example: One-click booking vs. FastTrak 15-field form
   - If new system is harder, adoption fails

**Training for Success**:
3. **Hands-On Training** (Not Just Demo):
   - One-on-one sessions (Glen, Jim, Tyler individually)
   - Duration: 1-2 hours each (not 15-minute overview)
   - Trainee performs tasks themselves (not just watching)
   - Repeat training if needed (Week 2 refresher)

4. **Job Aids**:
   - Printed quick reference cards (laminated, on desk)
   - Screenshots with step-by-step instructions
   - Video walkthroughs (optional, for visual learners)

**Adoption Enforcement**:
5. **Sunset Old Systems** (Forced Transition):
   - Phase 1: Parallel operation (2 weeks)
   - Phase 2: New system primary, old system backup (2 weeks)
   - Phase 3: Old system shut down (no going back)
   - Example: FastTrak login disabled after Week 4

6. **Management Buy-In**:
   - Glen champions new system (not Sperry)
   - Glen policy: "Use new system or explain why not"
   - Weekly check-ins: Who's using it? Who isn't?

**Monitoring & Intervention**:
7. **Usage Tracking**:
   - Log all system logins, actions (privacy-respectful)
   - Weekly report: Jim logged in 15 times, Tyler logged in 2 times (red flag)
   - Intervention: If usage low, 1-on-1 with staff ("What's blocking you?")

8. **Feedback Loop**:
   - First 30 days: Daily "How's it going?" check-ins
   - Capture friction points ("This button is confusing")
   - Fix usability issues quickly (Week 1 adjustments common)

---

### Contingency Plan

**If staff refuse to use system after 30 days**:
1. **Diagnose**: Why? (too hard, doesn't work, prefer old way?)
2. **Adjust**: Simplify UI, additional training, or fix bugs
3. **Escalate**: Kory Sr. reinforces expectation ("This is how we operate now")
4. **Last Resort**: If still ignored, pause rollout and reassess scope

**Partial Adoption Acceptable**:
- Example: Phase 1 lead nurturing works (automated), but staff still manually book (Phase 2 deferred)
- Don't force everything at once if overwhelming

---

### Risk Owner

**Primary**: Glen (responsible for staff adoption, training, enforcement)

**Secondary**: Sperry (responsible for usability, fixing friction points)

---

### Monitoring Approach

**Week 1-4 (Critical Period)**:
- Daily: Usage check (who logged in, what actions taken)
- Weekly: Staff survey (1-5 scale: "How easy is new system?")
- Intervention trigger: <50% usage rate

**Month 2-3**:
- Weekly: Usage metrics
- Monthly: Staff feedback session

**Ongoing**:
- Quarterly: System satisfaction survey

---

## Risk 3: Budget Overruns

**Category**: Financial Risk

**Severity**: MEDIUM-HIGH

**Probability**: MEDIUM

**Description**: Project costs exceed $1k-3k budget constraint. Examples:
- Phase 1 takes 4 weeks instead of 2 (labor cost doubles)
- Unexpected integrations required (JTZ API costs money)
- Third-party services more expensive than estimated (Twilio SMS costs spike)

**Impact**:
- Project halted mid-phase (incomplete system, wasted investment)
- Phase 2-3 deferred indefinitely (no budget left)
- Financial strain on TNT (cash flow tight)

**Root Causes**:
- Scope creep ("Can we also add...?")
- Underestimated complexity (integration harder than expected)
- Third-party price increases
- Rework due to bugs (time = money)

---

### Mitigation Strategy

1. **Fixed Scope Per Phase**:
   - Phase 1: Exactly what's in Lead Nurturing Project Brief (no additions)
   - Change requests tracked separately ("Phase 1.5" if budget allows)

2. **Conservative Estimates**:
   - Budget ranges provided (e.g., $500-1,000 for Phase 1)
   - Assume high end of range for planning

3. **Incremental Funding**:
   - Approve Phase 1 budget ($500-1k) only
   - Phase 2 approved after Phase 1 success (not all at once)
   - Prevents over-committing funds

4. **Monthly Service Cost Caps**:
   - Email/SMS: Set sending limits (alerts if approaching cap)
   - Cloud hosting: Choose fixed-price tier (not pay-per-use)

5. **No Vendor Lock-In**:
   - Choose tools with free/cheap alternatives if costs spike
   - Example: SendGrid → Mailgun if pricing changes

---

### Contingency Plan

**If Phase 1 exceeds $1k**:
- Pause, discuss with Kory Sr. (adjust budget, reduce scope, or defer features)

**If total budget approaching $3k with Phase 2 incomplete**:
- Prioritize: Finish core Phase 2 (booking/dispatch), defer nice-to-haves
- Phase 3 deferred to future budget cycle

---

### Risk Owner

**Primary**: Kory Sr. (budget approval authority)

**Secondary**: Sperry (cost tracking, estimates)

---

### Monitoring Approach

- Weekly: Sperry reports hours spent, estimated % complete
- Alert: If projected total >110% of high-end estimate

---

## Risk 4: Timeline Delays

**Category**: Schedule Risk

**Severity**: MEDIUM

**Probability**: MEDIUM

**Description**: Phases take longer than planned (2 weeks, 1 month, 5 weeks). Examples:
- Phase 1 takes 4 weeks instead of 2
- Phase 2 takes 8 weeks instead of 4
- Delays cascade (Phase 3 starts 3 months late)

**Impact**:
- Delayed benefits (staff still wasting time on manual processes)
- Kory Jr. unavailable for training (returns Jan 2026 - timeline critical)
- Opportunity cost (competitors implement automation first)

**Root Causes**:
- Underestimated complexity
- Scope creep
- Sperry availability (other projects, holidays)
- Staff availability for UAT (busy season conflicts)

---

### Mitigation Strategy

1. **Realistic Timelines**:
   - Estimates include buffer (2-week project = 3 weeks planned)
   - Account for holidays, busy seasons

2. **Critical Path Identification**:
   - What must finish before next step can start?
   - Example: Phase 1 testing blocks Phase 2 kickoff

3. **Parallel Work Where Possible**:
   - Example: Phase 2 planning starts during Phase 1 testing

4. **Weekly Status Updates**:
   - Sperry reports progress every Friday
   - Early warning if slipping ("This feature taking longer than expected")

5. **Scope Negotiation**:
   - If timeline at risk, reduce scope vs. delay
   - Example: Phase 2 launches with 80% features, 20% added later

---

### Contingency Plan

**If Phase 1 delayed >1 week**:
- Assess: What's blocking? Technical issue or availability?
- Adjust: Add resources (if available) or defer non-critical features

**If Kory Jr. returns before Phase 2 complete**:
- Prioritize his training on what's done (partial knowledge better than none)

---

### Risk Owner

**Primary**: Sperry (delivery timeline)

**Secondary**: Glen (coordination, UAT availability)

---

### Monitoring Approach

- Weekly: % complete vs. timeline
- Alert: If >1 week behind schedule

---

## Risk 5: Data Loss During Migration

**Category**: Data Risk

**Severity**: HIGH

**Probability**: LOW

**Description**: Customer data, bookings, or financial records lost during FastTrak migration or system cutover. Examples:
- Historical bookings not imported (lost trip history)
- Customer contact info corrupted
- QuickBooks invoices unlinked from bookings

**Impact**:
- Operational chaos (cannot find customer records)
- Financial errors (invoices lost, payments untracked)
- Compliance issues (inability to produce records)
- Catastrophic if unrecoverable

---

### Mitigation Strategy

1. **Pre-Migration Backup**:
   - Full export from FastTrak (all data, all formats)
   - Store in 3 locations (local PC, external drive, cloud)
   - Verify backup readable before migration

2. **Staged Migration**:
   - Week 1: Import 10% of data (test sample)
   - Week 2: Verify accuracy (manual spot-checks)
   - Week 3: Import remaining 90% if test successful

3. **Parallel Operation**:
   - FastTrak kept accessible (read-only) for 90 days post-migration
   - If data issue found, reference old system

4. **Validation Checks**:
   - Record counts: FastTrak customers (X) = New system customers (X)?
   - Revenue totals: FastTrak YTD ($XXX) = New system YTD ($XXX)?

5. **Rollback Plan**:
   - If migration fails, revert to FastTrak (subscription maintained for 60 days)

---

### Contingency Plan

**If data lost**:
1. Attempt recovery from backups
2. If unrecoverable: Manual re-entry from paper records (painful but doable)

---

### Risk Owner

**Primary**: Sperry (migration execution)

**Secondary**: Glen (data validation)

---

### Monitoring Approach

- Pre-migration: Backup verification
- Post-migration: Daily data integrity checks (first week)

---

## Risk 6: System Downtime During Cutover

**Category**: Operational Risk

**Severity**: MEDIUM

**Probability**: LOW-MEDIUM

**Description**: System outage during transition from old to new system. Examples:
- Database migration takes 8 hours (no bookings accepted during)
- DNS change delays (website down 4 hours)
- Integration failures (QuickBooks offline during sync)

**Impact**:
- Lost bookings (customers can't reach TNT)
- Revenue loss (potential deals abandoned)
- Customer frustration (calls go unanswered)

---

### Mitigation Strategy

1. **Off-Peak Cutover**:
   - Schedule migrations on Sunday nights (lowest traffic)
   - Avoid peak seasons (wedding season, holidays)

2. **Cutover Rehearsal**:
   - Test migration in staging environment first
   - Identify issues before production

3. **Rollback Readiness**:
   - If cutover fails, revert to old system within 1 hour
   - Communication plan: Notify staff of temporary outage

4. **Manual Fallback**:
   - Staff prepared to take phone bookings manually during cutover
   - Email/voicemail checked frequently

---

### Contingency Plan

**If extended outage (>4 hours)**:
- Activate manual processes (paper forms, phone logs)
- Follow up with customers after restoration

---

### Risk Owner

**Primary**: Sperry (cutover execution)

---

### Monitoring Approach

- Real-time during cutover (Sperry + Glen available)

---

## Risk 7: Key Person Dependency

**Category**: Organizational Risk

**Severity**: MEDIUM

**Probability**: MEDIUM

**Description**: Critical dependence on Sperry (developer) and Kory Jr. (admin backup). Examples:
- Sperry unavailable after January 2026 (critical bug unfixed)
- Kory Jr. still ramping up (not trained on all systems)
- No one else can troubleshoot issues

**Impact**:
- Delayed bug fixes (system broken for days/weeks)
- Knowledge loss (Sperry leaves, no documentation)
- Operational vulnerability

---

### Mitigation Strategy

1. **Comprehensive Documentation**:
   - All systems documented (architecture, configs, credentials)
   - Stored in TNT-owned repository (not Sperry's laptop)

2. **Knowledge Transfer**:
   - Kory Jr. trained as backup admin (hands-on, not just reading docs)
   - Glen trained on basic troubleshooting (restart services, check logs)

3. **Code Ownership**:
   - TNT owns all code (GitHub repo in TNT account)
   - Credentials stored in password manager (accessible to Kory Jr., Glen)

4. **Support Plan Post-Launch**:
   - Sperry available for emergency support (paid hourly if needed)
   - Transition plan for ongoing maintenance (by February 2026)

---

### Contingency Plan

**If Sperry unavailable and critical issue**:
- Kory Jr. attempts fix (with documentation)
- If unsuccessful: Hire contractor (freelance developer, ~$100-150/hour)

---

### Risk Owner

**Primary**: Kory Jr. (backup admin)

**Secondary**: Sperry (knowledge transfer)

---

### Monitoring Approach

- Monthly: Kory Jr. shadowing sessions (hands-on training)

---

## Risk 8: Integration Failures

**Category**: Technical Risk

**Severity**: MEDIUM

**Probability**: MEDIUM

**Description**: Third-party integrations break or become unavailable. Examples:
- QuickBooks API changes (invoices stop syncing)
- JTZ website form changes (lead parsing fails)
- Twilio outage (SMS notifications not sent)

**Impact**:
- Broken workflows (manual workarounds required)
- Data inconsistencies (invoices not synced to QuickBooks)
- Customer service degradation (missed notifications)

---

### Mitigation Strategy

1. **Graceful Degradation**:
   - If QuickBooks offline, queue invoices (sync when restored)
   - If Twilio down, send email instead of SMS

2. **Error Monitoring**:
   - Log all integration failures
   - Alert Sperry if 3+ consecutive failures

3. **Retry Logic**:
   - Automatic retries for transient failures (network glitches)
   - Exponential backoff (retry after 1 min, 5 min, 15 min)

4. **Manual Fallback**:
   - If integration broken >24 hours, manual process documented
   - Example: If QuickBooks sync fails, manual invoice entry until fixed

---

### Contingency Plan

**If integration permanently broken**:
- Assess: Is alternative available? (Different provider, different method)
- Temporary manual process while fix developed

---

### Risk Owner

**Primary**: Sperry (integration maintenance)

---

### Monitoring Approach

- Automated: Integration health checks (every 15 min)
- Alert: Sperry notified if integration down

---

## Risk Summary Table

| Risk | Severity | Probability | Priority | Owner |
|------|----------|-------------|----------|-------|
| 1. Systems don't work ("vibe coding") | HIGH | MEDIUM | **URGENT** | Sperry |
| 2. Systems ignored (staff resistance) | HIGH | MEDIUM-HIGH | **URGENT** | Glen |
| 3. Budget overruns | MEDIUM-HIGH | MEDIUM | High | Kory Sr. |
| 4. Timeline delays | MEDIUM | MEDIUM | Medium | Sperry |
| 5. Data loss during migration | HIGH | LOW | High | Sperry |
| 6. System downtime during cutover | MEDIUM | LOW-MEDIUM | Medium | Sperry |
| 7. Key person dependency | MEDIUM | MEDIUM | Medium | Kory Jr. |
| 8. Integration failures | MEDIUM | MEDIUM | Medium | Sperry |

---

## Risk Review Cadence

**Pre-Launch**: Weekly risk review (Sperry + Glen)

**Post-Launch (First 30 Days)**: Weekly risk review

**Ongoing**: Monthly risk review (add new risks as discovered)

---

