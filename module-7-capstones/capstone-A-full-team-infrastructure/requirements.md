# Capstone A: Requirements

## Deliverables

### 1. Configuration Hierarchy
- User-level CLAUDE.md template (each dev customizes their own)
- Project-level CLAUDE.md with build commands, team standards, architecture overview
- 4 directory-level CLAUDE.md files (web, api, worker, infra)

### 2. Path-Scoped Rules (5 files in .claude/rules/)
- testing.md: scoped to test files (**/*.test.tsx, **/*.test.ts, **/test_*.py)
- security.md: scoped to source files (packages/*/src/**/*.*)
- api-design.md: scoped to API and worker source (packages/api/**, packages/worker/**)
- infrastructure.md: scoped to Terraform files (**/*.tf)
- react-components.md: scoped to React source (packages/web/src/**/*.tsx)

### 3. Custom Skills (3 skills in .claude/skills/)
- safe-reviewer/SKILL.md: context: fork, allowed-tools: ["Read"]
- test-generator/SKILL.md: allowed-tools: ["Read", "Edit", "Bash(npm test *)", "Bash(python -m pytest *)"], argument-hint for file path
- doc-generator/SKILL.md: context: fork, allowed-tools: ["Read"]

### 4. CI Pipeline
- .github/workflows/claude-review.yml
- Triggers on: issue_comment (containing "@claude review")
- Steps: checkout, get diff, fetch prior comments, run review, post findings
- Uses: -p, --output-format json, --json-schema, --allowedTools

### 5. Multi-Pass Review Script
- review.sh (executable)
- Per-file pass: reviews each changed file individually
- Cross-file pass: reviews all files together for integration issues
- Output: structured JSON with severity, file, description, confidence
- Uses: claude -p for each pass

### 6. Team Onboarding Guide
- TEAM-SETUP.md
- Explains: what files exist, what each does, how to set up, how to use skills

## Quality Standards

- Every configuration file has clear comments explaining its purpose
- Path patterns are specific (no "**/*" catch-all)
- Skills have complete frontmatter with all relevant fields
- The CI workflow handles duplicate comments
- The review script handles errors gracefully
- The onboarding guide is understandable by someone who has only read Chapter 14
