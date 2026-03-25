# Investigation Timeline

## Day 1: Initial Triage (Session: investigation-perf)

### Objectives
- Identify the slow endpoint from the production report
- Read the request handler code
- Form initial hypotheses

### Expected Findings
- The /api/orders endpoint is the slow one
- The handler calls getOrdersWithDetails() and getCachedResponse()
- Two initial hypotheses: database issue or cache issue

### Milestone
Session ends with documented hypotheses ready for Day 2.

---

## Day 2: Deep Dive (Resume: investigation-perf)

### Objectives
- Resume the session and verify context is preserved
- Investigate the database layer (database.ts)
- Investigate the cache layer (cache.ts)

### Expected Findings
- Database has N+1 query pattern (21 queries instead of 1-2)
- Cache has a versioning bug that causes perpetual misses
- The two issues interact: broken cache exposes the N+1 pattern

### Milestone
Root cause identified. Ready to fork for parallel fix exploration.

---

## Day 3: Fix Exploration (Fork from investigation-perf)

### Branch A: Fix the Database
- Rewrite getOrdersWithDetails to use a JOIN query
- Estimate the performance improvement (21 queries -> 2)
- Note that fixing only the database still helps even if cache works

### Branch B: Fix the Cache
- Fix the version increment timing in setCachedResponse
- Estimate the performance improvement (cache hits eliminate queries)
- Note that fixing only the cache masks the N+1 but doesn't eliminate it

### Comparison
- Branch A: More robust fix (eliminates root cause)
- Branch B: Faster to implement (one-line change)
- Best approach: Fix both (cache for performance, database for correctness)

---

## Session Management Commands Reference

```bash
# Start/resume a named session
claude --resume investigation-perf

# Fork current session (within Claude Code)
# Type: fork_session

# Compact context (within Claude Code)
# Type: /compact [optional instructions]

# List recent sessions
claude --list
```
