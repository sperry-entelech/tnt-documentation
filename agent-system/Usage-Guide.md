# TNT Agent - Usage Guide

Quick reference for using the TNT Consultant Agent with Claude Code.

## Quick Start

### Method 1: Direct Agent (Simple)

```bash
cd tnt-documentation
claude-code --system-file agent-system/TNT-Consultant-Agent.md
```

Then tell Claude your task:
```
"Assess my lead nurturing MVP at /path/to/project"
"Implement wedding surcharge feature"
"Debug QuickBooks sync issue"
```

### Method 2: Helper Script (Task-Specific Prompts)

```bash
# Generate prompt for assessment
node agent-system/tnt-agent-helper.js assess /path/to/project

# Launch agent with generated prompt
claude-code --system-file tnt-agent-prompt.txt
```

## Available Helper Commands

### assess - Assess Existing MVP
```bash
node agent-system/tnt-agent-helper.js assess /path/to/project
```
Agent will scan project, identify phase, compare to specs, list gaps.

### implement - Build Feature
```bash
node agent-system/tnt-agent-helper.js implement phase-2 "add wedding premium"
```
Agent loads docs, implements feature following documented patterns.

### debug - Fix Issue
```bash
node agent-system/tnt-agent-helper.js debug "QuickBooks not syncing"
```
Agent compares actual vs. documented behavior, finds root cause, fixes.

### deploy - Deployment Check
```bash
node agent-system/tnt-agent-helper.js deploy phase-1
```
Agent runs Phase Gate Checklist, provides go/no-go recommendation.

### doc - Quick Doc Lookup
```bash
node agent-system/tnt-agent-helper.js doc Strategic-Analysis
```
Agent loads and summarizes specified document.

### context - Full Consultant Mode
```bash
node agent-system/tnt-agent-helper.js context "plan Phase 3 integration"
```
Agent loads all docs for complex multi-document tasks.

## Agent Capabilities

The agent can autonomously:
- ✅ Read project files and compare to specs
- ✅ Write code following documented patterns
- ✅ Run tests and validate implementations
- ✅ Identify gaps and technical debt
- ✅ Debug issues using documented behavior
- ✅ Check deployment readiness

The agent will always:
- Cite specific documentation
- Ask about existing code before proposing solutions
- Remember budget ($1k-3k) and LOW tech comfort constraints
- Maintain architectural consistency
- Prioritize QuickBooks integration
- Apply 95% pricing accuracy requirement (Phase 2)

## Workflow Examples

### Example 1: Assess MVP
```bash
node agent-system/tnt-agent-helper.js assess /projects/lead-nurturing
claude-code --system-file tnt-agent-prompt.txt

# Agent outputs:
# - Phase 1 identified
# - Missing: Day 7 reactivation email
# - Gap: Lead scoring incomplete
# - Recommendation: Implement missing features
```

### Example 2: Fix Bug
```bash
node agent-system/tnt-agent-helper.js debug "wedding pricing 15% not 25%"
claude-code --system-file tnt-agent-prompt.txt

# Agent:
# - Loads Pricing Logic doc
# - Finds: Wedding premium should be 25% (Fri-Sun)
# - Reviews pricing engine code
# - Identifies: Day check using wrong logic
# - Implements fix
# - Tests with sample bookings
```

### Example 3: Deploy
```bash
node agent-system/tnt-agent-helper.js deploy phase-2
claude-code --system-file tnt-agent-prompt.txt

# Agent runs checklist:
# ✅ Features complete
# ✅ 95% pricing accuracy validated
# ✅ QuickBooks sync tested
# ✅ LOW tech comfort UI approved
# ✅ Training materials ready
# Recommendation: GO for deployment
```

## Tips

1. **Be specific**: "Phase 2 booking system" not just "booking"
2. **Provide paths**: Exact file paths help agent
3. **Mention existing code**: "MVP at [path]" prevents rebuilding
4. **State constraints**: Budget/LOW tech comfort when relevant
5. **Validate outputs**: Agent should cite specific docs

## Troubleshooting

**Agent suggests wrong tech?**
→ "Check documentation - tech stack is specified"

**Agent ignores existing MVP?**
→ "MVP exists at [path] - enhance, don't rebuild"

**Agent forgets constraints?**
→ Remind: "Budget: $1k-3k, LOW tech comfort required"

## Files

**Agent**: `agent-system/TNT-Consultant-Agent.md`
**Helper**: `agent-system/tnt-agent-helper.js`
**Docs**: `project-docs/*.md`

## Next Steps

1. Test agent: `node agent-system/tnt-agent-helper.js doc Strategic-Analysis`
2. Assess MVP: Point agent at your project
3. Implement: Use for features, debugging, deployment

**Ready to build TNT systems with documented precision.**
