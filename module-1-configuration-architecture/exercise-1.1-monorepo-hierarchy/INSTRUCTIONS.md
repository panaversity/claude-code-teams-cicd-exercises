# Exercise 1.1: Build a Team Monorepo Configuration

**Engineering: Configuration Hierarchy Design** -- Scope instructions to the right audience at the right level.

## Goal

Create a complete three-level CLAUDE.md hierarchy for a team monorepo, with four path-scoped rules in .claude/rules/, and verify everything loads correctly using /memory.

## What You Have

- `sample-project/` -- A monorepo skeleton with three packages:
  - `packages/web/` -- React frontend with a sample component and test
  - `packages/api/` -- Python FastAPI backend with an endpoint and test
  - `packages/infra/` -- Terraform infrastructure with a module definition
- `sample-project/README.md` -- Team member profiles describing three developers with different preferences

## Your Tasks

### Step 1: Read the Team Profiles

Open `sample-project/README.md` and understand each developer's role and preferences. Note which preferences are personal (belong at user level) and which are team-wide (belong at project level).

### Step 2: Initialize the Project

```bash
cd sample-project
git init
mkdir -p .claude/rules
```

### Step 3: Create the User-Level CLAUDE.md

Create `~/.claude/CLAUDE.md` (or add to your existing one) with personal preferences that should follow you across all projects. Use the team profiles for inspiration, but remember: user-level instructions are personal, not shared.

### Step 4: Create the Project-Level CLAUDE.md

Create `sample-project/CLAUDE.md` with team-wide standards: build commands, test requirements, coding conventions that apply to all packages. This file will be committed to git and shared with the whole team.

### Step 5: Create Directory-Level CLAUDE.md Files

Create a CLAUDE.md in each package directory:
- `packages/web/CLAUDE.md` -- React/TypeScript conventions
- `packages/api/CLAUDE.md` -- FastAPI/Python conventions
- `packages/infra/CLAUDE.md` -- Terraform conventions

Each should contain only the conventions specific to that package.

### Step 6: Create Path-Scoped Rules

Create four files in `.claude/rules/`:

1. `testing.md` -- Testing conventions with a `paths` frontmatter field scoped to test files (`**/*.test.tsx`, `**/test_*.py`)
2. `api-design.md` -- API design standards scoped to API source files (`packages/api/src/**/*.py`)
3. `react-components.md` -- React component standards scoped to frontend source (`packages/web/src/**/*.tsx`)
4. `infrastructure.md` -- Terraform standards scoped to infra files (`**/*.tf`)

Each rules file needs YAML frontmatter with a `paths` field containing the appropriate glob pattern.

### Step 7: Verify with /memory

Open Claude Code in the sample-project directory and run `/memory`. Confirm:
- User-level CLAUDE.md appears
- Project-level CLAUDE.md appears
- Rules without paths appear (if any)
- Directory-level CLAUDE.md files do NOT appear yet

Then ask Claude to read a file in `packages/api/src/`. Run `/memory` again and confirm the API directory CLAUDE.md now appears.

### Step 8: Test Path Scoping

Ask Claude to edit `packages/web/src/Button.tsx`. Check that react-components.md loaded but infrastructure.md did not. Then ask Claude to edit `packages/infra/main.tf` and verify the reverse.

## Expected Results

- 3 CLAUDE.md files at different hierarchy levels (user, project, directory)
- 3 directory-level CLAUDE.md files (one per package)
- 4 path-scoped rules in .claude/rules/ with correct glob patterns
- /memory output showing correct loading at each stage
- Path-scoped rules loading only for matching file types

## Reflection

1. When you edited a .tsx file, which rules loaded? Did the infrastructure rule correctly stay out of scope?
2. What happens when a user-level CLAUDE.md conflicts with a project-level one? Which takes precedence and why?
3. If a fourth developer joins the team, what do they receive automatically from cloning the repo, and what must they configure on their own machine?
