# Capstone A: Full Team Infrastructure

**Engineering: Infrastructure Integration** -- Build a complete Claude Code team infrastructure from scratch.

## Goal

Create a production-ready Claude Code configuration for a four-person team working on a monorepo with four packages. This capstone integrates techniques from all modules: CLAUDE.md hierarchy, path-scoped rules, custom skills, CI review pipeline, and multi-pass review workflow.

## What You Have

- `team-monorepo/` -- A realistic 4-package monorepo skeleton with source files
  - `packages/web/` -- React frontend
  - `packages/api/` -- Python FastAPI backend
  - `packages/worker/` -- Background job processor (Python)
  - `packages/infra/` -- Terraform infrastructure
- `requirements.md` -- Complete specification of all deliverables
- `team-profiles.md` -- Descriptions of 4 developers with different roles and preferences

## Your Tasks

### Step 1: Design the Configuration Hierarchy

Read requirements.md and team-profiles.md. Design a CLAUDE.md hierarchy:
- User-level: What is personal to each developer?
- Project-level: What applies to the entire monorepo?
- Directory-level: What is specific to each package?

### Step 2: Create Path-Scoped Rules

Create .claude/rules/ files for:
- Testing conventions (scoped to test files across all packages)
- Security requirements (scoped to source files)
- API design standards (scoped to API and worker packages)
- Infrastructure conventions (scoped to .tf files)
- React component standards (scoped to .tsx files)

### Step 3: Build Three Shared Skills

Create .claude/skills/ with:
1. A security reviewer (context: fork, allowed-tools: Read)
2. A test generator (allowed-tools with argument-hint)
3. A documentation generator (context: fork, read-only)

### Step 4: Create a CI Review Pipeline

Write .github/workflows/claude-review.yml:
- Trigger on PR comments with "@claude review"
- Use -p, --output-format json, --json-schema
- Include duplicate comment avoidance
- Post structured findings as PR comments

### Step 5: Write a Multi-Pass Review Script

Create review.sh:
- Per-file review passes for each file in a PR
- Cross-file integration pass
- Confidence scoring in output
- Structured JSON findings

### Step 6: Verify Everything

- Run /memory to confirm the hierarchy loads correctly
- Test each skill invocation
- Dry-run the CI workflow locally with claude -p
- Run the review script against the sample code

### Step 7: Write Onboarding Documentation

Create a TEAM-SETUP.md explaining:
- What each configuration file does and why
- How a new developer sets up their environment
- How to invoke each skill
- How the CI pipeline works

## Expected Results

- Complete CLAUDE.md hierarchy (user + project + 4 directory-level files)
- 5 path-scoped rules in .claude/rules/
- 3 custom skills in .claude/skills/
- Working GitHub Actions workflow YAML
- Working multi-pass review shell script
- TEAM-SETUP.md onboarding guide
- /memory verification for all configuration levels

## Reflection

1. Which piece of infrastructure has the highest coupling? What breaks if it is removed?
2. How would you onboard a fifth team member who has never used Claude Code?
3. What would you change about this setup after six months of daily team use?
