# Exercise 3.2: Technique Comparison

**Engineering: Refinement Strategy Selection** -- Discover which iterative refinement technique fits which problem type.

## Goal

Solve three different problems using three different refinement techniques (concrete I/O examples, test-driven iteration, interview pattern) and compare their effectiveness through direct experience.

## What You Have

- `problem-1-json-reshaping/` -- A JSON transformation problem (use concrete I/O examples)
  - `input.json` -- Source data structure
  - `desired-output.json` -- Target data structure
- `problem-2-config-parser/` -- A config file parser (use test-driven iteration)
  - `sample.conf` -- A custom configuration file format
  - `test_parser.py` -- 6 test cases for the parser
  - `parser.py` -- Empty stub to implement
- `problem-3-api-endpoint/` -- An API endpoint design (use interview pattern)
  - `requirements.md` -- Deliberately ambiguous requirements document
- `comparison-template.md` -- Template for documenting your comparison

## Your Tasks

### Step 1: Problem 1 with Concrete I/O Examples

Open Claude Code and give it the input JSON and desired output JSON. Ask it to write a transformation function. Provide the concrete examples first, then let Claude derive the transformation rules.

### Step 2: Problem 2 with Test-Driven Iteration

Run the test suite for the config parser. All tests should fail. Use the test-driven iteration loop: report failures to Claude, get fixes, run tests, repeat.

```bash
python -m pytest problem-2-config-parser/test_parser.py -v
```

### Step 3: Problem 3 with Interview Pattern

Tell Claude about the requirements document and ask it to interview you before writing code. Let Claude ask clarifying questions about the ambiguous parts. Answer the questions, then have Claude generate the endpoint.

### Step 4: Rate and Compare

For each problem, rate the technique's effectiveness on a 1-5 scale:
- 1: Technique was a poor fit; required many corrections
- 3: Technique worked but was not ideal
- 5: Technique was a natural fit; produced good results quickly

Fill in the comparison template with your ratings and observations.

## Expected Results

- Problem 1 solved with a working JSON transformation function
- Problem 2 solved with all 6 tests passing
- Problem 3 solved with an API endpoint design that addresses all ambiguities
- Completed comparison template with ratings and observations

## Reflection

1. Did any technique work surprisingly well or poorly for its assigned problem?
2. What characteristics of a problem make it a good fit for the interview pattern?
3. If you could only use one refinement technique for all future tasks, which would you choose and why?
