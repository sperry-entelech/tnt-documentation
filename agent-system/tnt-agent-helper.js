#!/usr/bin/env node

/**
 * TNT Agent Helper
 * Generates task-specific prompts for Claude Code agent
 * Usage: node tnt-agent-helper.js [command] [args]
 */

const fs = require('fs');
const path = require('path');

const DOCS_PATH = path.join(__dirname, '../project-docs');
const AGENT_PROMPT_FILE = path.join(__dirname, 'TNT-Consultant-Agent.md');

// Load agent prompt
const loadAgentPrompt = () => {
  if (!fs.existsSync(AGENT_PROMPT_FILE)) {
    console.error(`❌ Agent prompt not found: ${AGENT_PROMPT_FILE}`);
    process.exit(1);
  }
  return fs.readFileSync(AGENT_PROMPT_FILE, 'utf8');
};

// Command definitions
const commands = {
  assess: {
    description: 'Assess existing MVP against documented specs',
    usage: 'node tnt-agent-helper.js assess [project-path]',
    buildPrompt: (args) => {
      const projectPath = args[0] || '.';
      const agentContext = loadAgentPrompt();

      return `${agentContext}

## Task: Assess Existing MVP

**Project Path**: ${projectPath}

**Instructions**:
1. Scan project directory structure
2. Identify which TNT phase (Phase 1: Lead Nurturing, Phase 2: Booking, Phase 3: Additional)
3. Load relevant documentation from ${DOCS_PATH}
4. Compare actual implementation to documented architecture
5. Read key files and check against documented patterns
6. Identify gaps, deviations, and technical debt

**Deliverable**:
- Phase identified
- Architecture compliance status
- Missing features
- Deviations from specs
- Technical debt issues
- Prioritized fix list
- Effort estimates

**Remember**: This is an existing MVP - enhance, don't rebuild. Budget constraint applies.`;
    }
  },

  implement: {
    description: 'Implement feature based on documented specs',
    usage: 'node tnt-agent-helper.js implement [phase] [feature-description]',
    buildPrompt: (args) => {
      const phase = args[0] || 'unknown';
      const feature = args.slice(1).join(' ') || 'feature';
      const agentContext = loadAgentPrompt();

      return `${agentContext}

## Task: Implement Feature

**Phase**: ${phase}
**Feature**: ${feature}

**Instructions**:
1. Load relevant documentation from ${DOCS_PATH}
2. Check if there's existing code for this feature
3. If existing: Compare to documented architecture, fix deviations
4. If new: Implement following documented patterns
5. Write code maintaining architectural consistency
6. Add comments referencing documentation
7. Test implementation per Testing Strategy

**Code Requirements**:
- Follow documented architecture patterns
- Maintain LOW tech comfort (simple, intuitive)
- Budget-conscious implementation
- Comment with doc references
- Test coverage

**Deliverable**: Implementation code with doc references, test results, integration notes`;
    }
  },

  debug: {
    description: 'Debug issue using documented specs',
    usage: 'node tnt-agent-helper.js debug [issue-description]',
    buildPrompt: (args) => {
      const issue = args.join(' ') || 'issue';
      const agentContext = loadAgentPrompt();

      return `${agentContext}

## Task: Debug Issue

**Issue**: ${issue}

**Instructions**:
1. Understand problem scope
2. Identify which phase/component affected
3. Load relevant documentation from ${DOCS_PATH}
4. Compare actual vs. documented behavior
5. Read relevant code files
6. Identify root cause
7. Propose and implement fix
8. Validate fix

**Deliverable**: Root cause analysis, fix implementation, test validation, prevention recommendations`;
    }
  },

  deploy: {
    description: 'Run deployment checklist',
    usage: 'node tnt-agent-helper.js deploy [phase]',
    buildPrompt: (args) => {
      const phase = args[0] || 'unknown';
      const agentContext = loadAgentPrompt();

      return `${agentContext}

## Task: Deployment Readiness Check

**Phase**: ${phase}

**Instructions**:
1. Load Phase Gate Checklist from ${DOCS_PATH}
2. Review project files
3. Check all criteria (features, testing, LOW tech comfort, QuickBooks integration)
4. Run deployment checklist
5. Identify any blockers

**Critical Checks**:
- Phase 1: Lead response <5min, 80%+ adoption
- Phase 2: 95%+ pricing accuracy, QuickBooks sync
- Phase 3: Integration with Phase 1+2 verified
- All: LOW tech comfort, UAT approval

**Deliverable**: Go/No-Go recommendation, checklist status, blocker list, deployment plan`;
    }
  },

  doc: {
    description: 'Quick documentation lookup',
    usage: 'node tnt-agent-helper.js doc [doc-name]',
    buildPrompt: (args) => {
      const docName = args[0] || 'Strategic-Analysis';
      const agentContext = loadAgentPrompt();

      return `${agentContext}

## Task: Documentation Lookup

**Document**: ${docName}

**Instructions**:
1. Load TNT-${docName}.md from ${DOCS_PATH}
2. Summarize key sections
3. Highlight critical requirements
4. Note constraints and dependencies

**Deliverable**: Document summary with key requirements highlighted`;
    }
  },

  context: {
    description: 'Load full consultant context',
    usage: 'node tnt-agent-helper.js context [task-description]',
    buildPrompt: (args) => {
      const task = args.join(' ') || 'consultation';
      const agentContext = loadAgentPrompt();

      return `${agentContext}

## Task: Full Consultant Mode

**Task**: ${task}

**Instructions**:
Full access to all TNT documentation at ${DOCS_PATH}.

**Your Role**:
- Answer questions about TNT systems, requirements, architecture
- Guide implementation decisions based on documented specs
- Ensure consistency across phases
- Flag deviations from requirements
- Help troubleshoot production issues

**Current MVPs**:
- Phase 1: Lead Nurturing (N8N operational)
- Phase 2: Booking System (Next.js operational)

**Remember**: LOW tech comfort, $1k-3k budget, existing MVPs (enhance don't rebuild), QuickBooks critical, 95% pricing accuracy

Proceed with the task using all available documentation.`;
    }
  }
};

// Generate prompt
const generatePrompt = (command, args) => {
  const cmd = commands[command];
  if (!cmd) {
    console.error(`❌ Unknown command: ${command}`);
    console.log('\nAvailable commands:');
    Object.keys(commands).forEach(key => {
      console.log(`  ${key}: ${commands[key].description}`);
      console.log(`    Usage: ${commands[key].usage}`);
    });
    process.exit(1);
  }

  return cmd.buildPrompt(args);
};

// Main execution
const main = () => {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === 'help') {
    console.log('TNT Agent Helper - Generate prompts for Claude Code agent\n');
    console.log('Available commands:');
    Object.keys(commands).forEach(key => {
      console.log(`\n  ${key}`);
      console.log(`    ${commands[key].description}`);
      console.log(`    ${commands[key].usage}`);
    });
    console.log('\nOutput: tnt-agent-prompt.txt');
    console.log('Usage: claude-code --system-file tnt-agent-prompt.txt\n');
    process.exit(0);
  }

  const command = args[0];
  const cmdArgs = args.slice(1);

  const prompt = generatePrompt(command, cmdArgs);
  const outputFile = 'tnt-agent-prompt.txt';

  fs.writeFileSync(outputFile, prompt);
  console.log(`✅ Prompt generated: ${outputFile}`);
  console.log(`\n📋 Next: claude-code --system-file ${outputFile}\n`);
};

main();
