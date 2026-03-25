# Exercise 3.1: Data Transformer with Test-Driven Iteration

**Engineering: Test-Driven Iteration** -- Use failing tests as a feedback loop to converge on correct behavior.

## Goal

Build a Python function that normalizes 30 rows of inconsistently formatted dates into ISO 8601 format (YYYY-MM-DD), using test-driven iteration with Claude Code to pass all 8 test cases.

## What You Have

- `messy-dates.csv` -- 30 rows of dates in wildly inconsistent formats
- `test_transformer.py` -- 8 test cases covering edge cases
- `expected-output.csv` -- The correct output for all 30 rows
- `transformer.py` -- Empty stub with the function signature to implement

## Your Tasks

### Step 1: Examine the Data

Read messy-dates.csv to understand the range of date formats. You will see formats like:
- "March 5th, 2024" (written-out month with ordinal suffix)
- "5/3/2024" (ambiguous day/month order)
- "2024.03.05" (dot separators)
- "03-05-24" (two-digit year)
- And many more variations

### Step 2: Run the Test Suite

```bash
python -m pytest test_transformer.py -v
```

All 8 tests should fail since transformer.py contains only a stub.

### Step 3: Start Test-Driven Iteration

Open Claude Code and begin the iteration loop:

1. Tell Claude the test results (paste the pytest output)
2. Ask Claude to implement or fix the `normalize_date` function to address the failures
3. Run the tests again
4. Report the new results to Claude
5. Repeat until all tests pass

Aim to fix one category of date format per iteration rather than asking Claude to solve everything at once.

### Step 4: Verify Against Expected Output

Once all 8 tests pass, run the transformer against the full CSV:

```bash
python -c "
import csv
from transformer import normalize_date
with open('messy-dates.csv') as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(f'{row[\"original\"]} -> {normalize_date(row[\"original\"])}')"
```

Compare the output with expected-output.csv.

### Step 5: Count Your Iterations

Record how many iterations it took to pass all 8 tests. Note which date format required the most iterations to handle correctly.

## Expected Results

- A working `normalize_date` function in transformer.py
- All 8 test cases passing
- Output matching expected-output.csv for all 30 rows
- A count of iterations and notes on which formats were hardest

## Reflection

1. How many iterations did it take to pass all 8 tests? Could a single prompt have gotten there directly?
2. Which date format category was hardest to normalize? What made it challenging?
3. How would you apply the test-driven iteration pattern to a task where no test suite exists?
