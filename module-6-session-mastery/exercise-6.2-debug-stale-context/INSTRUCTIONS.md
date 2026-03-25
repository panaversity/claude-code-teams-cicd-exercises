# Exercise 6.2: Debug Stale Context

**Engineering: Context Recovery** -- Diagnose which parts of a resumed session's context are stale and choose the correct recovery strategy.

## Goal

Analyze a session log from a resumed session, compare file versions before and after external changes, identify stale assumptions, and write a context-update prompt that corrects the session without starting over.

## What You Have

- `session-log.txt` -- Transcript of a Claude Code session that was suspended and resumed after external changes
- `before/` -- Original file versions that were current during the initial session
- `after/` -- Changed file versions (modified outside Claude Code while the session was suspended)
- `stale-context-checklist.md` -- Decision framework for resume vs compact vs fresh start

## Your Tasks

### Step 1: Read the Session Log

Read session-log.txt and note every assumption Claude made about the codebase. These include: file contents, function signatures, test results, directory structure, and dependency versions.

### Step 2: Compare Before and After

Diff the files in before/ and after/ to identify exactly what changed:
- Which files were modified?
- Which functions changed signatures?
- Were any files added or deleted?
- Did any configuration change?

### Step 3: Identify Stale Assumptions

List every assumption from the session log that is now invalid due to the file changes. For each stale assumption, note:
- What Claude believed
- What is actually true now
- How this could lead to bad advice

### Step 4: Apply the Stale-Context Checklist

Using the checklist, determine the best recovery strategy:
- **Resume with context update**: If most context is valid and only specific items are stale
- **/compact with preservation**: If context is bloated but core findings are still valid
- **Fresh start with summary**: If too many assumptions are stale to correct individually

### Step 5: Write a Context-Update Prompt

If the checklist indicates "resume with context update," write a prompt that informs the session about all changes. The prompt should be concise but complete, covering every stale assumption.

Example format:
```
Several files changed since our last session. Here is what changed:
1. [file]: [what changed and why it matters]
2. [file]: [what changed and why it matters]

Please update your understanding before continuing. The following
assumptions from our previous conversation are no longer valid:
- [stale assumption 1]
- [stale assumption 2]
```

## Expected Results

- A list of all assumptions from the session log
- A diff summary of before/ vs after/ changes
- Each stale assumption identified with the correct current state
- Stale-context checklist completed with a recommended strategy
- A context-update prompt (if resume is the recommended strategy)

## Reflection

1. How many assumptions in the session log became invalid after the file changes?
2. Would /compact have fixed the staleness, or is the issue that previously-fetched file contents are outdated?
3. What team practice could prevent stale-context issues from affecting shared investigations?
