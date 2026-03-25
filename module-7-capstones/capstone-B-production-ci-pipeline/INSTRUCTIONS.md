# Capstone B: Production CI Pipeline

**Engineering: Pipeline Production-Readiness** -- Build a cost-aware, duplicate-free CI pipeline for an open-source project.

## Goal

Create a production-grade CI pipeline for a medium-sized project that uses Claude Code for review, test generation, and documentation checks, while handling cost constraints, duplicate avoidance, and batch processing.

## What You Have

- `open-source-project/` -- A Python/TypeScript project with 15+ source files, tests, and configs
- `pipeline-requirements.md` -- Specification of all pipeline features needed
- `cost-budget.md` -- API cost constraints and optimization guidelines

## Your Tasks

### Step 1: Assess the Project

Read the source files in open-source-project/. Understand the project structure, existing tests, and current CI (if any).

### Step 2: Write the CLAUDE.md

Create a CLAUDE.md with:
- Review standards specific to this project
- Test conventions matching the existing test patterns
- Documentation requirements
- What to report and what to skip

### Step 3: Build the Review Workflow

Create .github/workflows/review.yml:
- Trigger on PR comments with "@claude review"
- Structured JSON output with schema
- Duplicate comment avoidance
- --max-turns to limit API usage

### Step 4: Build the Test Generation Workflow

Create .github/workflows/test-suggestions.yml:
- Trigger on PR push events
- Provide existing tests as context to avoid duplication
- Structured output with suggested test cases
- --max-turns for cost control

### Step 5: Build the Nightly Batch Workflow

Create .github/workflows/nightly-analysis.yml:
- Trigger on schedule (cron)
- Comprehensive technical debt analysis
- Uses batch-friendly configuration
- Produces a report artifact

### Step 6: Add Cost Controls

Review cost-budget.md and implement:
- --max-turns limits on each workflow
- Batch API for non-urgent analysis
- Token-aware prompts (concise, focused)

### Step 7: Test All Workflows Locally

Run each workflow's claude -p command locally and verify:
- Structured output matches the schema
- Findings are relevant and actionable
- Cost (token usage) is within budget

## Expected Results

- CLAUDE.md with project-specific review standards
- 3 GitHub Actions workflows (review, test suggestions, nightly)
- Duplicate avoidance in the review workflow
- --max-turns cost controls in all workflows
- Local test results showing correct structured output

## Reflection

1. How did you allocate the API cost budget across the three workflows?
2. What would happen if the duplicate avoidance step failed? How would you detect and recover?
3. What parts of this pipeline would transfer unchanged to a completely different project?
