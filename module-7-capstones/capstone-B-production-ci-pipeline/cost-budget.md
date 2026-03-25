# API Cost Budget

## Monthly Budget: $200/month for CI

## Cost Estimates (approximate)

| Operation | Estimated Tokens | Estimated Cost | Max Runs/Month |
|-----------|:----------------:|:--------------:|:--------------:|
| PR review (per run) | ~15,000 | ~$0.50 | ~200 |
| Test suggestions (per run) | ~10,000 | ~$0.35 | ~300 |
| Nightly analysis | ~50,000 | ~$1.50 | ~30 |

## Budget Allocation

| Workflow | Monthly Budget | Rationale |
|----------|:--------------:|-----------|
| PR reviews | $100 | Core value, runs on every PR |
| Test suggestions | $50 | Helpful but not blocking |
| Nightly analysis | $45 | Batch-friendly, runs once daily |
| Buffer | $5 | Retries and unexpected usage |

## Cost Control Strategies

1. **--max-turns**: Limit the number of tool-use turns per run
   - Review: 10 turns max
   - Test suggestions: 5 turns max
   - Nightly: 15 turns max

2. **Batch API**: Use for nightly analysis (50% cost savings, up to 24 hours processing)

3. **Focused prompts**: Tell Claude exactly what to review/skip to minimize unnecessary exploration

4. **Conditional execution**: Skip test suggestions for docs-only PRs

5. **Token monitoring**: Log token usage from --output-format json response for tracking
