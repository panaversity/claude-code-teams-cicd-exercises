# Exercise 6.1: Multi-Day Investigation

**Engineering: Session Persistence** -- Use named sessions and forking to maintain investigation context across days.

## Goal

Simulate a multi-day performance investigation using named sessions, session resumption, and session forking to explore parallel hypotheses.

## What You Have

- `investigation-project/src/server.ts` -- Express app with a slow endpoint
- `investigation-project/src/database.ts` -- Database layer with N+1 query pattern
- `investigation-project/src/cache.ts` -- Cache layer with invalidation issue
- `investigation-timeline.md` -- Multi-day investigation plan with milestones

## Your Tasks

### Step 1: Start a Named Session (Day 1)

```bash
cd investigation-project
claude --resume investigation-perf
```

In this session, investigate server.ts:
- Identify the slow endpoint
- Note initial hypotheses about the cause
- Ask Claude to analyze the request flow

Before ending the session, tell Claude: "I'm stopping for today. My findings so far are [summarize]. I suspect the issue is in [your hypothesis]."

### Step 2: Resume the Session (Day 2)

```bash
claude --resume investigation-perf
```

Verify that Claude remembers your prior findings. Continue the investigation into database.ts:
- Have Claude read the database module
- Identify the N+1 query pattern
- Discuss with Claude whether this is the root cause or a contributing factor

### Step 3: Fork to Test Two Hypotheses

From your resumed session, create two parallel investigation branches:

**Branch A**: The N+1 query is the root cause.
- Fork the session
- Ask Claude to propose a fix using batch queries
- Estimate the performance improvement

**Branch B**: The cache invalidation is the root cause.
- Fork the session (from the original, not from Branch A)
- Ask Claude to analyze the cache.ts module
- Identify the invalidation issue and propose a fix

### Step 4: Compare Branches

Review the findings from both branches. Which hypothesis better explains the performance regression? Write a root cause summary.

### Step 5: Use /compact

In the longest session, run `/compact` with a custom instruction:
```
/compact Preserve all findings about the performance regression root cause and the two hypothesis branches.
```

Verify that your key findings survived the compaction.

## Expected Results

- A named session that persists across "days" (terminal closures)
- Two forked sessions exploring parallel hypotheses
- A root cause summary based on the comparative investigation
- Evidence that /compact preserved critical investigation context

## Reflection

1. When you resumed the session, did Claude remember your prior findings accurately?
2. How did forking the session help compare hypotheses without losing your baseline?
3. At what point would you abandon a resumed session and start fresh with a written summary instead?
