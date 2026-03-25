# Exercise 4.2: Debug a Broken Pipeline

**Engineering: CI Diagnostics** -- Correlate error logs with specific configuration bugs to fix broken workflows.

## Goal

Diagnose and fix five bugs across two GitHub Actions workflow files, using pipeline error logs to identify each root cause.

## What You Have

- `.github/workflows/broken-review.yml` -- Review workflow with 3 bugs
- `.github/workflows/broken-tests.yml` -- Test workflow with 2 bugs
- `pipeline-logs/review-run-1.log` -- Error output from the broken review workflow
- `pipeline-logs/review-run-2.log` -- Second run showing duplicate comments
- `pipeline-logs/test-run-1.log` -- Error output from the broken test workflow
- `diagnosis-template.md` -- Template for documenting each bug

## Your Tasks

### Step 1: Read the Broken Workflows

Read both YAML files completely before making any changes. Note every flag, trigger, and step configuration.

### Step 2: Read the Error Logs

Read all three log files. For each error, note the exact error message and which step it occurred in.

### Step 3: Diagnose broken-review.yml (3 bugs)

- **Bug 1**: The review step is missing a critical flag for non-interactive mode
- **Bug 2**: The structured output uses the wrong field name when extracting results
- **Bug 3**: There is no step to check for and avoid duplicate review comments

### Step 4: Diagnose broken-tests.yml (2 bugs)

- **Bug 4**: The test generation step is missing tool permissions
- **Bug 5**: The workflow triggers on the wrong event type

### Step 5: Fix All Bugs

Edit both workflow files to fix all five bugs. For each fix, write a one-sentence explanation of why the original was wrong.

### Step 6: Document Your Diagnosis

Fill in the diagnosis template with the symptom, root cause, and fix for each bug.

## Expected Results

- All 5 bugs identified with correct root causes
- Both workflow files fixed and functional
- Completed diagnosis template with symptom/cause/fix for each bug

## Reflection

1. Which bug was hardest to identify from the logs alone? What additional information would have helped?
2. How does feeding prior review comments back into the next run prevent duplicate comments?
3. If you were designing a CI template for your team, which of these five bugs would you guard against with documentation vs automation?
