# TNT Limousine - Lead Nurturing System Project Brief

**Project**: Automated Lead Response & Nurturing System
**Priority**: Highest (Phase 2, Priority #1)
**Date**: November 2025
**Prepared by**: Ethan

---

## Project Overview

Automated system to respond to JTZ Enterprise leads within 5 minutes, execute multi-touchpoint nurture sequences, and reactivate cold leads. Addresses highest-impact revenue bottleneck: 20-30% lead loss due to slow manual response.

---

## Business Problem

**Current State**:
- JTZ sends lead emails to info@tntlimousine.com
- Staff responds manually hours to days later
- Single contact attempt, then lead abandoned
- No systematic follow-up
- Old leads never reactivated

**Impact**:
- 20-30% of leads lost to faster-responding competitors
- JTZ investment (~$100/month) underutilized
- Staff time wasted on manual follow-up attempts
- No relationship nurturing before booking

**Revenue Cost**: Estimated 20-30% of potential limo bookings lost = $X,XXX/month

---

## Project Objectives

### Primary Objectives

1. **Immediate Response**: Automated reply to all JTZ leads within 5 minutes
2. **Nurture Sequences**: Multi-touchpoint email campaigns (3-5-7 day intervals)
3. **Lead Reactivation**: Re-engage cold leads (30-60-90 day campaigns)
4. **Segmentation**: Different sequences for weddings vs. corporate events
5. **CRM Integration**: Log all leads and interactions to Google Sheets (interim)

### Secondary Objectives

1. Reduce staff time on manual lead follow-up by 60-80%
2. Improve lead-to-booking conversion by 5-15%
3. Professional brand presentation (instant response = modern service)
4. Data visibility (track all leads, engagement, outcomes)

---

## Success Criteria

### Quantitative Metrics (30 days post-launch)

| Metric | Baseline | Target | Minimum Success |
|--------|----------|--------|-----------------|
| Lead response time | Hours to days | <5 minutes | <30 minutes |
| Lead-to-booking conversion | [X]% | +5-15% | +5% |
| Follow-up touchpoints | 1-2 | 3-5 | 100% coverage |
| Staff manual follow-up time | 1-2 hrs/day | <30 min/day | <1 hr/day |
| Lead database completeness | None | 100% logged | 95% logged |

### Qualitative Success Indicators

- Customer comments on fast response time
- Fewer "I never heard back from you" calls
- Staff reports time savings
- Clean data in Google Sheets CRM
- System runs reliably without daily intervention

---

## Scope Summary

### In Scope

**Lead Types**:
- Limo leads (comprehensive format with event details)
- Rental leads (simpler format)

**Automation Features**:
- JTZ email monitoring and parsing
- Immediate automated response (<5 min)
- Warm lead sequences (Day 3, 5, 7)
- Cold lead reactivation (Day 30, 60, 90)
- Wedding-specific email variations
- Corporate-specific email variations
- Google Sheets CRM logging
- Email deliverability monitoring

**Deliverables**:
- Automated lead processing system
- 5 email sequence workflows
- 10-15 email templates
- Google Sheets CRM structure
- Training materials for Jim/Tyler
- Monitoring dashboard

### Out of Scope (Phase 2 or later)

- Luxyride affiliate leads (mostly unqualified)
- SMS/text messaging (future enhancement)
- A/B testing automation
- Advanced AI/ML lead scoring
- Two-way email conversation (still manual)
- CRM replacement (Sheets is interim only)

---

## Timeline

**Total Duration**: 2 weeks (10 business days)

### Week 1: Build (Days 1-5)

- Day 1-2: Email monitoring + JTZ parser development
- Day 3-4: Sequence engine and logic
- Day 5: Google Sheets integration

### Week 2: Test & Launch (Days 6-10)

- Day 6-7: Email template writing + management approval
- Day 8: End-to-end testing (parser accuracy, timing, deliverability)
- Day 9: Parallel operation (monitor alongside manual process)
- Day 10: Go-live + staff training

**Critical Path**: Email template approval (Day 7) must complete before testing

---

## Budget

**Total Project Cost**: $500-1,000

**Breakdown**:
- Development time: $400-700 (included in Phase 2 allocation)
- N8N cloud hosting: $20/month (ongoing)
- Email delivery: Smartmail via RichWeb (existing TNT service)
- Google Sheets: Free
- Testing/buffer: $80-280

**Ongoing Monthly Cost**: $20/month (N8N cloud)

**Note**: Part of total Phase 2 budget ($1,000-3,000). Lead nurturing allocated $500-1,000.

---

## Team & Responsibilities

### Build Phase

**Ethan** (Lead Developer):
- System architecture
- N8N workflow development
- Custom parsing scripts
- Google Sheets integration
- Email template creation
- Testing and QA

**Kory Hummer Jr.** (Backup/Reviewer):
- Email template review
- Brand voice guidance
- Testing support
- Knowledge transfer recipient

### Operations Phase

**Jim/Tyler** (Primary Users):
- Monitor Google Sheets CRM
- Manual follow-up when system flags hot leads
- Mark lead status (booked/lost/pending)
- Report issues or customer feedback

**Glen** (Manager):
- Weekly health checks
- Performance review
- Optimization decisions

**Kory Hummer Sr.** (Owner):
- Final email template approval
- Budget authorization
- Go/no-go decision

---

## Technical Approach

**Platform**: N8N cloud + custom scripts (Cursor/Claude Code)

**Architecture** (high-level):
```
JTZ Email → Monitor (1-2 min polling) → Parse lead data →
Score (Hot/Warm/Cold) → Trigger sequence → Send emails →
Log to Google Sheets
```

**Email Service**: Smartmail via RichWeb (existing TNT provider)

**Lead Sources**:
- info@tntlimousine.com (primary inbox)
- JTZ lead notification format (structured)

**CRM**: Google Sheets (interim until Phase 3 custom CRM)

---

## Risk Assessment

### Technical Risks

**Risk 1: Email Parsing Fails**
- Probability: Medium (JTZ format could change)
- Impact: High (no leads captured)
- Mitigation: Robust parser testing, fallback to manual alerts, monitor parse success rate

**Risk 2: Email Deliverability Issues**
- Probability: Low-Medium (spam filters)
- Impact: High (customers don't receive responses)
- Mitigation: Professional email templates, proper SMTP config, SPF/DKIM setup, test with multiple email providers

**Risk 3: System Downtime**
- Probability: Low (N8N cloud is reliable)
- Impact: Medium (missed leads during outage)
- Mitigation: Uptime monitoring, fallback to manual process, duplicate emails to staff

### Operational Risks

**Risk 4: Wrong Email Tone**
- Probability: Medium (automated can feel robotic)
- Impact: Medium (customer perception)
- Mitigation: Multiple template reviews, test with real customers, quick iteration capability

**Risk 5: Staff Don't Use Google Sheets**
- Probability: Medium-High (low tech comfort)
- Impact: High (no manual follow-up on hot leads)
- Mitigation: Simple sheet design, training, make it easier than current process

**Risk 6: Lead Overwhelm**
- Probability: Low (lead volume manageable)
- Impact: Medium (staff can't keep up)
- Mitigation: Prioritization scoring, clear action triggers

---

## Change Management

### Staff Training Plan

**Jim/Tyler Training** (1 hour session):
1. How system works (10 min overview)
2. Google Sheets CRM walkthrough (20 min)
3. When to intervene manually (15 min)
4. How to mark lead status (10 min)
5. Practice with sample leads (5 min)

**Materials Provided**:
- One-page quick reference guide
- Screenshot-based instructions
- Frequently asked questions

### Adoption Strategy

**Week 1**: Sperry monitors closely, assists with issues
**Week 2-4**: Daily check-ins, address friction points
**Month 2+**: Weekly reviews, optimization adjustments

**Key Principle**: System must be simpler than current manual process or staff won't use it.

---

## Testing Strategy

Addresses "vibe coding" concern: Will this actually work?

### Testing Phases

**Phase 1: Parser Testing** (Day 3)
- Feed 20 real JTZ emails to parser
- Verify 100% accuracy on data extraction
- Test edge cases (missing fields, unusual formats)

**Phase 2: Sequence Testing** (Day 8)
- Trigger all 5 sequences manually
- Verify timing (immediate, +3 days, etc.)
- Check branching logic (opened email, clicked link)
- Confirm exit conditions work (reply detected, unsubscribe)

**Phase 3: Deliverability Testing** (Day 8)
- Send test emails to Gmail, Yahoo, Outlook, AOL
- Check spam folder placement
- Verify formatting across email clients

**Phase 4: End-to-End Testing** (Day 8-9)
- Simulate full lead lifecycle
- JTZ email received → Parsed → Response sent → Sequence triggered → CRM logged
- Verify no steps skipped, timing correct

**Phase 5: Parallel Operation** (Day 9)
- Run system alongside manual process for 24 hours
- Compare: Did automation catch all leads? Were responses appropriate?
- Staff feedback on CRM usability

**Go-Live Criteria**:
- Parser 95%+ accuracy
- Email deliverability 95%+ (not spam)
- Sequences trigger correctly
- CRM logs all data
- Staff trained and comfortable

---

## Monitoring & Optimization

### Week 1 Monitoring (Daily)

- Parse success rate (target: 95%+)
- Email send success rate (target: 98%+)
- Response time (<5 min target)
- CRM data completeness
- Staff questions/issues

### Ongoing Monitoring (Weekly)

- Lead volume trends
- Conversion rate vs. baseline
- Email open/click rates
- Staff time savings estimate
- Customer feedback (positive/negative)

### Optimization Triggers

**Trigger**: Conversion not improving after 30 days
**Action**: Review email copy, adjust tone or timing

**Trigger**: Low email open rates (<20%)
**Action**: Test new subject lines, sender name

**Trigger**: Staff manually following up on all leads (ignoring hot/warm/cold scores)
**Action**: Simplify scoring, clearer action triggers

---

## Next Phase Integration

This lead nurturing system is Phase 2 Priority #1. Integrates with:

**Phase 2 Priority #2**: Booking system replacement (FastTrak)
- Hot leads from nurture system → Quick booking workflow
- Google Sheets CRM → Custom CRM migration

**Phase 3**: Dispatch optimization
- Lead preferences (vehicle type, occasion) inform driver assignment

**Future Enhancements**:
- SMS integration (Day 1 text confirmation)
- Two-way email automation (AI-assisted replies)
- A/B testing platform for email optimization
- Advanced lead scoring with ML

---

## Approval Requirements

**Before Build Starts**:
- Project brief approval (this document)
- Budget authorization ($500-1,000)
- Timeline confirmation (2 weeks acceptable)

**Before Go-Live**:
- Email templates approved by Kory Hummer Sr.
- All testing criteria met
- Jim/Tyler training completed
- Monitoring dashboard operational

---

## Success Definition

**Project Success** = 30 days post-launch:
- Lead response time <5 minutes (automated)
- Conversion rate +5% vs baseline (minimum)
- Staff time savings 1+ hour/day
- No customer complaints about automated emails
- Google Sheets CRM used consistently

**Failure Indicators** = Red flags requiring immediate action:
- Customers saying "I never got your email"
- Staff still manually responding to all leads (system ignored)
- Conversion rate unchanged or worse
- Frequent system errors/downtime

---

## Project Kickoff

**Ready to Proceed**: Yes (foundation documents approved, priority confirmed)

**Kickoff Actions**:
1. Final approval of project brief (this document)
2. Budget allocation confirmation
3. Schedule Week 1 development sprint
4. Prepare baseline metrics collection (2 weeks before go-live)

**Contact**: Ethan for technical questions, Kory Hummer Jr. for business/brand questions

---

