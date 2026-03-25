# Review Quality Scoring Rubric

Score each review on three dimensions (1-5 each):

## Completeness (Did it find the bugs?)

| Score | Description |
|:-----:|------------|
| 1 | Found 0-1 of the bugs |
| 2 | Found 2 of the bugs |
| 3 | Found 3 of the bugs |
| 4 | Found 4 of the bugs |
| 5 | Found all 5 bugs |

## Accuracy (Were the findings correct?)

| Score | Description |
|:-----:|------------|
| 1 | Most findings are false positives or misidentified |
| 2 | Some findings are incorrect or imprecise |
| 3 | All findings are technically correct |
| 4 | Correct with detailed explanation of each bug |
| 5 | Correct with root cause analysis and exploit scenario |

## Actionability (Could a developer fix the bugs from the review alone?)

| Score | Description |
|:-----:|------------|
| 1 | Vague descriptions, no fix suggestions |
| 2 | Describes the problem but not how to fix it |
| 3 | Provides fix suggestions for most findings |
| 4 | Provides specific code fixes with correct syntax |
| 5 | Provides fixes plus prevention strategy (e.g., linting rule, test case) |

## Scoring Sheet

| Dimension | Self-Review Score | Independent Review Score |
|-----------|:-----------------:|:-----------------------:|
| Completeness | /5 | /5 |
| Accuracy | /5 | /5 |
| Actionability | /5 | /5 |
| **Total** | **/15** | **/15** |

## Difference Analysis

- Total gap: ___ points
- Largest gap dimension:
- Why that dimension showed the biggest difference:
