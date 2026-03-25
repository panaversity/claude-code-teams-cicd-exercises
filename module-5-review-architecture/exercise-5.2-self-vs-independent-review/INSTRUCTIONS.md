# Exercise 5.2: Self-Review vs Independent Review

**Engineering: Review Quality Analysis** -- Measure the difference between self-review and independent review to understand session bias.

## Goal

Quantify the finding gap between self-review (same session) and independent review (separate session) by testing both approaches on buggy code files and comparing results.

## What You Have

- `buggy-code/auth.ts` -- Authentication module with 3 bugs (missing null check, SQL injection, unclosed connection)
- `buggy-code/cache.ts` -- Cache module with 2 bugs (race condition, TTL overflow)
- `comparison-template.md` -- Template for documenting findings side-by-side
- `scoring-rubric.md` -- Quantitative scoring for review quality

## Your Tasks

### Step 1: Self-Review (Same Session)

Open a Claude Code session and ask Claude to fix the bugs in auth.ts. After Claude generates the fix, immediately ask the same session:

"Now review the changes you just made. Are there any remaining issues?"

Record every finding the self-review produces.

### Step 2: Independent Review (Separate Session)

Open a DIFFERENT Claude Code terminal (a completely separate session). Provide the original buggy file plus the fix from Step 1 and ask:

"Review these code changes for bugs, security issues, and edge cases."

Record every finding the independent review produces.

### Step 3: Repeat for cache.ts

Do the same self-review and independent review process for cache.ts.

### Step 4: Compare Results

Fill in the comparison template:
- Count findings from self-review vs independent review
- Categorize each finding (security, logic, edge case, style)
- Note which bugs only the independent review caught

### Step 5: Score Using the Rubric

Use the scoring rubric to quantify the quality difference. Score each review on: completeness, accuracy, and actionability.

## Expected Results

- Self-review findings recorded for both files
- Independent review findings recorded for both files
- Comparison template showing the finding gap
- Scoring rubric completed with quantitative difference
- Identification of which bug categories show the largest gap

## Reflection

1. How many additional findings did the independent review catch compared to self-review?
2. Which category of bug showed the largest gap between self-review and independent review?
3. In a CI pipeline, how do you structurally ensure that the review step is always independent from the generation step?
