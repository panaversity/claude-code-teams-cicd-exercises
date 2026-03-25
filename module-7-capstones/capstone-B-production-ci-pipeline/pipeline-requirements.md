# Pipeline Requirements

## Review Workflow
- Triggers on "@claude review" comment on PRs
- Produces structured JSON with severity, file, description, confidence
- Avoids duplicate comments (checks prior comments before posting)
- Limits API usage with --max-turns 10
- Posts findings as a formatted PR comment

## Test Suggestion Workflow
- Triggers on PR push events (opened, synchronize)
- Reads changed files and existing test files
- Suggests only NEW test scenarios not covered by existing tests
- Limits API usage with --max-turns 5
- Posts suggestions as a PR comment

## Nightly Analysis Workflow
- Triggers on cron schedule (e.g., 2 AM daily)
- Comprehensive technical debt analysis of the entire codebase
- Identifies: unused code, overly complex functions, missing error handling, test gaps
- Produces a report artifact (not a PR comment)
- Can use batch-friendly configuration for cost savings

## Cross-Cutting Concerns
- All workflows use CLAUDE.md for project context
- All workflows use --output-format json
- Review and test workflows use --json-schema for structured output
- ANTHROPIC_API_KEY from GitHub secrets
- Cost budget: see cost-budget.md
