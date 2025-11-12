# TNT Limousine - Automation Documentation

Comprehensive documentation for TNT Limousine's automation project: lead nurturing, booking system, pricing engine, and Phase 3 enhancements.

## Quick Start

### Use the TNT Consultant Agent

```bash
# Clone this repo
git clone https://github.com/sperry-entelech/tnt-documentation.git
cd tnt-documentation

# Launch agent with Claude Code
claude-code --system-file agent-system/TNT-Consultant-Agent.md
```

### Use Helper Script

```bash
# Assess existing MVP
node agent-system/tnt-agent-helper.js assess /path/to/project

# Implement feature
node agent-system/tnt-agent-helper.js implement phase-2 "add feature"

# Debug issue
node agent-system/tnt-agent-helper.js debug "describe issue"
```

## Repository Structure

```
tnt-documentation/
├── project-docs/              # Core project documentation
│   ├── TNT-Strategic-Analysis.md
│   ├── TNT-Budget-ROI-Analysis.md
│   ├── TNT-Lead-Nurturing-Project-Brief.md
│   ├── TNT-Risk-Management-Plan.md
│   └── TNT-Master-Project-Index.md
│
├── agent-system/              # Claude Code agent system
│   ├── TNT-Consultant-Agent.md          # Agent system prompt
│   ├── tnt-agent-helper.js              # Helper script
│   └── Usage-Guide.md                   # How to use the agent
│
└── README.md                  # This file
```

## Project Overview

**TNT Limousine** (Richmond VA, est. 1991) is automating operations to:
- Fix lead loss (20-30% currently lost)
- Eliminate pricing errors (FastTrak 30-50% quotes need adjustment)
- Reclaim staff time (60-70% on manual tasks)
- Enable growth (scale to 20+ vehicles without staff increases)

**Budget**: $1k-3k total
**Constraint**: LOW tech comfort for all staff
**Approach**: Phased with validation gates

## Current State

### Phase 1: Lead Nurturing (MVP Operational)
- N8N workflow automation
- <5 min automated response
- 3-5-7 day nurture sequence
- Google Sheets CRM
- Budget: $500-1k

### Phase 2: FastTrak Replacement (MVP Operational)
- Next.js + Node.js + PostgreSQL
- Booking system with pricing engine
- 95%+ pricing accuracy target
- QuickBooks integration
- Budget: $1k-2.5k

### Phase 3: Additional Automation (Planned)
- Dispatch Enhancement (GPS + driver app): $800-1.5k
- Driver Coordination (scheduling + performance): $600-1.2k
- Admin Automation (reports + documents + e-signatures): $700-1.4k

## Key People

- **Kory Hummer Sr.** - Owner, budget approval
- **Glen Pozin** - Operations Manager/Dispatcher, UAT lead
- **Annette** - Accountant (P&L/Balance Sheet from QuickBooks)
- **Kory Jr.** - Future Admin (returns Jan 2026)
- **Jim, Tyler** - Office staff, end users
- **Ethan** - Developer (Months 1-6)

## Tech Stack

- **Automation**: N8N Cloud
- **Frontend**: Next.js
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **CRM**: Google Sheets (Phase 1)
- **Email**: Smartmail SMTP or alternatives (Instantly, Kit, Mailchimp)
- **Accounting**: QuickBooks integration

## Documentation

### Core Documents

**Strategic Foundation**:
- **Strategic Analysis** - Business case, current state analysis, constraints
- **Budget & ROI Analysis** - Financial justification, $1k-3k investment

**Project Briefs**:
- **Lead Nurturing Project Brief** - Phase 1 scope, objectives, timeline
- More briefs available in full documentation set

**Risk & Support**:
- **Risk Management Plan** - Known risks, mitigation strategies
- **Master Project Index** - Navigation guide for all documents

### Full Documentation Set (36 Documents)

The complete documentation includes:
- Foundation docs (4): Strategic Analysis, Operations Assessment, Tech Assessment, Metrics Framework
- Phase 1 Lead Nurturing (7 docs): Project Brief, Technical Blueprint, Workflow Specs, Email Templates, etc.
- Phase 2 FastTrak Replacement (12 docs): Technical Blueprints, Pricing Logic, Database Schema, etc.
- Phase 3 Additional Automation (6 docs): Dispatch, Driver, Admin project briefs and blueprints
- Supporting docs (7): Risk, Change Management, Testing, Budget/ROI, Integration, Maintenance, Phase Gates

See **TNT-Master-Project-Index.md** for complete navigation.

## Using the Agent

The TNT Consultant Agent is a specialized Claude Code agent that:
- Has full context on all documentation
- Understands existing MVPs and constraints
- Can assess code, implement features, debug issues
- Ensures implementations match documented specs
- Maintains budget and LOW tech comfort awareness

### Basic Usage

```bash
# Launch agent
claude-code --system-file agent-system/TNT-Consultant-Agent.md

# Then ask questions:
"Assess my lead nurturing MVP against documented specs"
"Implement wedding surcharge per Pricing Logic doc"
"Debug QuickBooks integration issue"
```

### With Helper Script

The helper generates task-specific prompts:

```bash
# Assess MVP
node agent-system/tnt-agent-helper.js assess /path/to/project
# Outputs: tnt-agent-prompt.txt

# Launch with generated prompt
claude-code --system-file tnt-agent-prompt.txt
```

See **agent-system/Usage-Guide.md** for complete instructions.

## Key Constraints

1. **LOW tech comfort** - Simple UIs, minimal training
2. **Budget: $1k-3k** - Cost-conscious solutions only
3. **Existing MVPs** - Enhance, don't rebuild
4. **QuickBooks integration** - Critical for Annette's workflow
5. **95% pricing accuracy** - Phase 2 requirement
6. **Phase gates** - Validate before proceeding

## Contributing

This is internal TNT Limousine documentation. Updates should:
- Reference specific doc sections
- Maintain architectural consistency
- Stay within budget constraints
- Preserve LOW tech comfort focus

## License

Internal documentation for TNT Limousine automation project.

## Contact

- **Developer**: Ethan
- **Operations**: Glen Pozin
- **Owner**: Kory Hummer Sr.
