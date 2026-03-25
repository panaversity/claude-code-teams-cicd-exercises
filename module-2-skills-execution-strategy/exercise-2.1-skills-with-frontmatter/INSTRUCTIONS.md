# Exercise 2.1: Build Skills with Frontmatter

**Engineering: Skill Architecture** -- Create reusable skills with context isolation, tool restrictions, and parameter prompting.

## Goal

Build three custom skills using YAML frontmatter fields: a security reviewer with `context: fork`, a test generator with `allowed-tools` and `argument-hint`, and a documentation writer with read-only restrictions. Test each skill against the provided sample project.

## What You Have

- `project/` -- A sample codebase with source files to review, test, and document
  - `project/src/api/auth.ts` -- Authentication module with deliberate security issues
  - `project/src/api/users.ts` -- User endpoint code for test generation
- `skill-templates/` -- Skeleton SKILL.md files to complete:
  - `skill-templates/safe-reviewer/SKILL.md` -- Security reviewer skeleton
  - `skill-templates/test-generator/SKILL.md` -- Test generator skeleton
  - `skill-templates/doc-writer/SKILL.md` -- Documentation writer skeleton

## Your Tasks

### Step 1: Read the Sample Code

Read `project/src/api/auth.ts` and `project/src/api/users.ts`. Note the security issues in auth.ts (they are there for the reviewer to find) and the testable behaviors in users.ts.

### Step 2: Complete the Safe Reviewer Skill

Edit `skill-templates/safe-reviewer/SKILL.md`:
- Add `context: fork` to the frontmatter (so findings do not pollute the main session)
- Add `allowed-tools: ["Read"]` (reviewer should only read, never edit)
- Write the skill body with instructions for what to look for (OWASP Top 10, hardcoded secrets, missing input validation)

### Step 3: Complete the Test Generator Skill

Edit `skill-templates/test-generator/SKILL.md`:
- Add `allowed-tools: ["Read", "Edit", "Bash(npm test *)"]` (can read, write tests, and run them)
- Add `argument-hint: "Path to the source file to generate tests for"` (prompts user for target)
- Write the skill body with instructions for test generation (cover success/error paths, edge cases, existing test patterns)

### Step 4: Complete the Doc Writer Skill

Edit `skill-templates/doc-writer/SKILL.md`:
- Add `context: fork` (documentation generation should not affect the main session)
- Add `allowed-tools: ["Read"]` (should read source but not modify it)
- Write the skill body with instructions for generating JSDoc/TSDoc documentation

### Step 5: Install and Test Each Skill

Copy the completed skill directories into your project's `.claude/skills/` directory. Test each one:
- Invoke the safe-reviewer on auth.ts and verify it finds the security issues
- Invoke the test-generator on users.ts with the argument-hint prompt
- Invoke the doc-writer on users.ts and verify it produces documentation without editing the source

### Step 6: Verify Tool Restrictions

Try to make the safe-reviewer edit a file. It should be blocked by the `allowed-tools` restriction. Document what happens when a skill tries to use a tool it is not allowed to use.

## Expected Results

- Three completed SKILL.md files with correct frontmatter
- Each skill successfully invokable from Claude Code
- Safe-reviewer identifies security issues in auth.ts without editing anything
- Test-generator creates tests for users.ts and runs them
- Doc-writer generates documentation without modifying source files
- Evidence that tool restrictions are enforced

## Reflection

1. Why does the safe-reviewer need context: fork? What would happen to your main session without it?
2. If a skill needs to read files and run tests but must never edit code, what is the correct allowed-tools configuration?
3. When should a reusable workflow be a skill vs a section in CLAUDE.md? What is the key deciding factor?
