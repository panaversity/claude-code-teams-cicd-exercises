# Exercise 5.1: Build a Multi-Pass Review Script

**Engineering: Review Workflow Design** -- Split large PR reviews into per-file and cross-file passes for better coverage.

## Goal

Build a shell script that reviews 8 PR files using per-file local analysis passes followed by a cross-file integration pass, catching three deliberate bugs including a cross-file interface contract violation.

## What You Have

- `sample-pr/` -- 8 changed files across TypeScript, Python, and Terraform
  - Files contain 3 deliberate bugs: SQL injection (file 3), null dereference (file 6), broken interface contract (between files 2 and 5)
- `review-template.sh` -- Skeleton review script to complete
- `review-criteria.md` -- REPORT/SKIP categories for each review pass

## Your Tasks

### Step 1: Read All PR Files

Read all 8 files in sample-pr/. Note the three deliberate bugs and which files they appear in. Pay special attention to the interface contract between files 2 and 5.

### Step 2: Write Review Criteria

Read review-criteria.md and understand the REPORT/SKIP categories. The per-file pass focuses on local bugs (injection, null safety). The cross-file pass focuses on integration issues (contracts, imports, type mismatches).

### Step 3: Complete the Review Script

Edit review-template.sh to implement:
1. A per-file review loop that runs `claude -p` on each file individually
2. Structured JSON output with confidence scores for each finding
3. A cross-file integration pass that receives all per-file findings plus the full PR context
4. Final output that merges per-file and cross-file findings

### Step 4: Run the Script

Execute the script against the sample PR files:

```bash
chmod +x review-template.sh
./review-template.sh
```

### Step 5: Verify Coverage

Check that the script caught all three bugs:
- SQL injection in file 3 (should be caught by per-file pass)
- Null dereference in file 6 (should be caught by per-file pass)
- Broken interface contract between files 2 and 5 (should be caught by cross-file pass)

### Step 6: Add Confidence Scoring

Examine the confidence fields in the output. Which findings have high confidence? Which have low? Would you route low-confidence findings to human review automatically?

## Expected Results

- A working review script with per-file and cross-file passes
- All three bugs detected with appropriate confidence levels
- Structured JSON output with severity, category, file, and confidence fields
- The interface contract bug caught by the cross-file pass (not the per-file pass)

## Reflection

1. Did the per-file pass or the cross-file pass catch the interface contract bug? Why?
2. How would you parallelize the per-file passes for faster execution on large PRs?
3. What confidence threshold would you set for auto-approving findings vs requiring human review?
