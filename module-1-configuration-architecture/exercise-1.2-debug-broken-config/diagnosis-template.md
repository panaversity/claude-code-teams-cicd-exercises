# Configuration Diagnosis Template

## Step 1: Inventory All Configuration Files

List every configuration file you found, its location, and whether it has a paths field:

| File | Location | Has paths? | Pattern |
|------|----------|-----------|---------|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

## Step 2: Precedence Trace

For each scenario, trace which rules SHOULD load and which ACTUALLY load:

### Scenario A: Editing `packages/web/src/App.tsx`

**Expected rules:** 
**Actual rules (given current patterns):** 
**Discrepancy:** 

### Scenario B: Editing `packages/web/src/App.test.tsx`

**Expected rules:** 
**Actual rules (given current patterns):** 
**Discrepancy:** 

### Scenario C: Editing `packages/api/src/main.py`

**Expected rules:** 
**Actual rules (given current patterns):** 
**Discrepancy:** 

### Scenario D: Editing `packages/infra/main.tf`

**Expected rules:** 
**Actual rules (given current patterns):** 
**Discrepancy:** 

## Step 3: Bug Identification

### Bug 1
**File:** 
**Current pattern:** 
**Problem:** 
**Fixed pattern:** 
**Why the fix works:** 

### Bug 2
**File:** 
**Current pattern:** 
**Problem:** 
**Fixed pattern:** 
**Why the fix works:** 

## Step 4: Verification

After fixing both bugs, run /memory for each scenario and record results:

| Scenario | Rules Loaded | Correct? |
|----------|-------------|----------|
| App.tsx | | |
| App.test.tsx | | |
| main.py | | |
| main.tf | | |
