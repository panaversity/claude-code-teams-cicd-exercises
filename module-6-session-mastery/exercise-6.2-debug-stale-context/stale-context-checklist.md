# Stale Context Decision Checklist

Answer each question, then follow the decision path.

## Step 1: Assess Staleness Scope

How many of Claude's assumptions are now invalid?

- [ ] 0-2 assumptions are stale -> **Resume with context update**
- [ ] 3-5 assumptions are stale -> **Evaluate further (Step 2)**
- [ ] 6+ assumptions are stale -> **Likely fresh start**

## Step 2: Assess Impact

For the stale assumptions, how critical are they to the current task?

- [ ] Stale items are peripheral (e.g., pool size changed but we are working on auth logic) -> **Resume with context update**
- [ ] Stale items are central (e.g., the file we are refactoring was already partially refactored) -> **Evaluate further (Step 3)**
- [ ] Stale items fundamentally change the approach (e.g., a new file does most of what we planned) -> **Fresh start**

## Step 3: Assess Correction Effort

Can you write a context-update prompt that covers all stale items in under 20 lines?

- [ ] Yes, all changes are summarizable briefly -> **Resume with context update**
- [ ] No, the changes are too interconnected to summarize briefly -> **Fresh start with summary**

## Step 4: Check for File Staleness vs Conversation Staleness

Is the staleness in file contents (Claude read files that have changed) or in conversation context (Claude made plans that are now wrong)?

- [ ] File contents only -> **Resume with context update** (tell Claude to re-read specific files)
- [ ] Conversation context only -> **/compact with preservation instructions** (rewrite the context)
- [ ] Both -> **Fresh start with summary** (too much has changed)

## Decision

Based on the above:

- [ ] **Resume with context update**: Write a prompt listing all changes
- [ ] **/compact with preservation**: Run /compact with instructions to keep valid findings
- [ ] **Fresh start with summary**: Start a new session with a written summary of valid findings

## Your Assessment

| Question | Answer | Notes |
|----------|--------|-------|
| How many stale assumptions? | | |
| Are stale items central or peripheral? | | |
| Can changes be summarized in <20 lines? | | |
| File staleness, conversation staleness, or both? | | |
| **Recommended strategy** | | |
