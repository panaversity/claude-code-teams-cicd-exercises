# Exercise 4.1: Build a GitHub Actions Review Workflow

**Engineering: CI Pipeline Construction** -- Build a working CI workflow that runs Claude Code on pull requests with structured output.

## Goal

Create a complete GitHub Actions workflow that triggers on PR comments, runs Claude Code in non-interactive mode with structured JSON output, and posts findings as PR comments. Test the workflow locally before committing the YAML.

## What You Have

- `sample-app/` -- A small Express.js API with 3 endpoints (2 contain deliberate bugs)
  - `sample-app/src/index.ts` -- Main server with routes
  - `sample-app/src/middleware.ts` -- Request middleware
  - `sample-app/src/handlers.ts` -- Route handlers with bugs
  - `sample-app/package.json` -- Project configuration with scripts
  - `sample-app/test/handlers.test.ts` -- Existing tests (incomplete)
- `sample-app/CLAUDE.md` -- Review standards (incomplete; you will expand it)
- `review-schema.json` -- JSON schema for structured review output
- `workflow-template.yml` -- Skeleton GitHub Actions workflow to complete

## Your Tasks

### Step 1: Find the Bugs

Read the sample-app source code. Two of the three handlers contain deliberate bugs:
- One has a security vulnerability
- One has a logic error that produces wrong results

Identify both before building the review pipeline.

### Step 2: Expand the CLAUDE.md

Add CI-specific review standards to `sample-app/CLAUDE.md`:
- What to report (security issues, logic errors, missing error handling)
- What to skip (style issues, TODOs, missing docs)
- Test generation standards

### Step 3: Complete the Workflow Template

Edit `workflow-template.yml` to create a working GitHub Actions workflow:
- Trigger on PR comments containing "@claude review"
- Check out the repository
- Get the PR diff
- Run `claude -p` with `--output-format json` and the review schema
- Include `--allowedTools` for the tools Claude needs
- Post findings as a PR comment

### Step 4: Test Locally

Run the review locally using the same flags:

```bash
cd sample-app
claude -p "Review the source code for bugs and security issues" \
  --output-format json \
  --json-schema "$(cat ../review-schema.json)" \
  --allowedTools "Read,Bash(npm test *)"
```

Verify the output matches the review-schema.json structure.

### Step 5: Add Duplicate Avoidance

Add a step to the workflow that fetches existing review comments and includes them in the prompt so Claude does not duplicate prior findings.

## Expected Results

- Both bugs identified in the sample app
- Expanded CLAUDE.md with CI review standards
- Completed workflow YAML that would run on GitHub Actions
- Local test output matching the review schema
- Duplicate avoidance step included in the workflow

## Reflection

1. What happens if you forget the -p flag in a CI workflow? How would you diagnose the issue from CI logs?
2. Why does the workflow need --allowedTools when interactive mode asks for permission dynamically?
3. When would you use --bare mode in CI instead of letting Claude Code load the project's CLAUDE.md?
