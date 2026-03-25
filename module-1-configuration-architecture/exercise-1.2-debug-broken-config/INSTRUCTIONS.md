# Exercise 1.2: Debug a Broken Configuration

**Engineering: Configuration Diagnostics** -- Trace precedence chains to find and fix configuration bugs.

## Goal

Diagnose why a team's Claude Code configuration is misbehaving: test conventions are not loading for nested test files, and infrastructure rules are leaking into React components. Fix both bugs without introducing new ones.

## What You Have

- `broken-project/` -- A monorepo with five configuration files containing two bugs
  - `.claude/CLAUDE.md` -- Project-level configuration
  - `.claude/rules/testing.md` -- Test conventions (BUG: wrong paths pattern)
  - `.claude/rules/infrastructure.md` -- Terraform conventions (BUG: overly broad pattern)
  - `.claude/rules/react-components.md` -- React conventions (correct)
  - `.claude/rules/api-conventions.md` -- API conventions (correct)
- `broken-project/packages/` -- Sample source files in web/, api/, and infra/ directories
- `diagnosis-template.md` -- Structured template for documenting your trace

## Your Tasks

### Step 1: Read All Configuration Files

Read every configuration file in the broken-project directory. Do not change anything yet. Note the paths field in each rules file and the instructions in the project CLAUDE.md.

### Step 2: Trace the Precedence Chain

Using the diagnosis template, trace which rules would load for each of these scenarios:
- Editing `packages/web/src/App.tsx`
- Editing `packages/web/src/App.test.tsx`
- Editing `packages/api/src/main.py`
- Editing `packages/infra/main.tf`

For each scenario, list which rules files SHOULD load and which ACTUALLY load given the current (broken) patterns.

### Step 3: Identify Bug 1 -- Test Conventions Not Loading

The testing.md rule uses `paths: ["*.test.ts"]`. This pattern only matches test files in the repository root, not in nested directories like `packages/web/src/App.test.tsx`.

Document the bug: what the pattern is, what it should be, and why.

### Step 4: Identify Bug 2 -- Infrastructure Rules Leaking

The infrastructure.md rule uses `paths: ["**/*"]`. This matches every file in the repository, not just Terraform files. When you edit a React component, infrastructure rules load alongside React rules.

Document the bug: what the pattern is, what it should be, and why.

### Step 5: Fix Both Bugs

Edit the two broken rules files:
- Change testing.md paths to match test files in any directory
- Change infrastructure.md paths to match only Terraform files

### Step 6: Verify the Fixes

Open Claude Code in the broken-project directory. For each of the four scenarios from Step 2, ask Claude to read the relevant file, then run /memory to verify only the correct rules loaded.

## Expected Results

- A completed diagnosis template showing the precedence trace for all four scenarios
- Two bugs identified with clear root causes
- Both rules files fixed with correct glob patterns
- /memory output confirming correct scoping for all four scenarios

## Reflection

1. Which file contained the overly broad glob pattern, and what was the correct narrowing?
2. What bash command would you run to find all CLAUDE.md and rules files in any project you inherit?
3. How would you prevent this class of configuration bug on a real team (code review, testing, documentation)?
