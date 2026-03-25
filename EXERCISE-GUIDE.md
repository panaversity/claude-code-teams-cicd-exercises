# Claude Code for Teams, CI/CD & Advanced Configuration: Practice Exercises

**From Solo Tool to Shared Engineering Infrastructure**

_By Panaversity: Building the AI-Native Engineering Workforce_

---

## How This Guide Works

These exercises are engineering practice, not tutorials. Each one drops you into a realistic scenario with starter files, broken configurations, or incomplete workflows. Your job is to diagnose, build, fix, or extend the system using the techniques from Chapter 18.

Every exercise follows a consistent pattern: you receive a problem statement, a set of starter files, and a series of tasks. The tasks are ordered so that each step verifies the previous one. You will not find solutions embedded in the exercises. The verification comes from Claude Code itself: `/memory` confirms configuration loading, test suites confirm data transformations, and structured JSON output confirms pipeline correctness.

The core skills practiced across all modules are configuration scoping (who sees what instructions, and when), tool selection (skills vs rules vs CLAUDE.md vs settings.json), diagnostic technique (tracing precedence chains, reading logs, using /memory), and pipeline engineering (non-interactive mode, structured output, duplicate avoidance). These skills transfer directly to the certification exam and to real team infrastructure work.

Each exercise ends with three reflection questions. These are not optional. The questions surface patterns that connect individual exercises to the broader architecture. Writing your answers, even briefly, builds the mental model that makes capstone projects manageable.

---

## The Configuration Engineering Framework

1. **Identify Scope**: Who needs this instruction? (user, project, directory, path-scoped)
2. **Choose Mechanism**: CLAUDE.md, .claude/rules/, skills, or settings.json?
3. **Implement**: Write the configuration files
4. **Verify**: Use /memory or -p to confirm loading behavior
5. **Test Boundaries**: Edit matching and non-matching files to check path scoping
6. **Document**: Explain the reasoning so teammates understand why

---

## Module 1: Configuration Architecture

> **Core Skill:** Designing team configuration hierarchies that scope correctly

### Exercise 1.1: Build a Team Monorepo Configuration

**The Problem:** Your team has a monorepo with frontend (React), backend (Python FastAPI), and infrastructure (Terraform) packages. Three developers have different preferences. The project needs consistent standards regardless of who is working.

**Your Task:**
1. Create a three-level CLAUDE.md hierarchy (user, project, directory) using the provided sample-project structure
2. Create four path-scoped rules in .claude/rules/ (testing, API, React, infrastructure)
3. Verify everything loads correctly using /memory
4. Test that path rules only load for matching files by editing files in different packages

**What You'll Learn:**
- How the three-level hierarchy resolves conflicting preferences without manual coordination
- That path-scoped rules load on demand (not at startup), keeping token usage efficient
- How /memory is the primary diagnostic tool for all configuration issues

**Reflection Questions:**
1. When you edited a .tsx file, which rules loaded? Did infrastructure rules stay out?
2. What happens when a user-level CLAUDE.md conflicts with a project-level one? Which wins?
3. If a new developer joins the team, what configuration do they get automatically from cloning the repo, and what must they set up personally?

---

### Exercise 1.2: Debug a Broken Configuration

**The Problem:** A team project has five configuration files, but Claude is ignoring the test conventions and applying infrastructure rules to React components. Something in the configuration hierarchy is wrong, and two separate bugs are causing the misbehavior.

**Your Task:**
1. Read all five configuration files in the broken-project/ directory without changing anything
2. Trace the precedence chain for each rule using the provided diagnosis template
3. Identify why test conventions are not loading (hint: the paths field uses a pattern that does not match nested files)
4. Identify why infrastructure rules leak into React files (hint: the glob pattern is too broad)
5. Fix both issues and verify with /memory that correct scoping is restored

**What You'll Learn:**
- How to systematically trace configuration precedence without guessing
- That glob patterns like `*.test.ts` (without `**/`) only match files in the root, not nested directories
- The debugging technique of reading all configurations before changing any, which prevents fixing one bug while introducing another

**Reflection Questions:**
1. Which file contained the overly broad glob pattern, and how did you narrow it to the correct scope?
2. What bash command would you run to find all CLAUDE.md and rules files in any project?
3. How would you prevent this class of configuration bug from recurring on a real team?

---

## Module 2: Skills & Execution Strategy

> **Core Skill:** Creating reusable skills and choosing the right execution mode for each task

### Exercise 2.1: Build Skills with Frontmatter

**The Problem:** Your team runs the same three workflows repeatedly: security review of auth code, test generation for API endpoints, and documentation generation for public interfaces. Each workflow needs specific tool restrictions and execution context. Currently, developers write ad-hoc prompts every time, producing inconsistent results.

**Your Task:**
1. Create a `safe-reviewer` skill with `context: fork` and `allowed-tools: ["Read"]` that reviews code for security issues in isolation
2. Create a `test-generator` skill with `allowed-tools: ["Read", "Edit", "Bash(npm test *)"]` and an `argument-hint` that prompts for the target file path
3. Create a `doc-writer` skill with `context: fork` that generates documentation without modifying source files
4. Test each skill by invoking it on the provided sample project files
5. Verify that tool restrictions are enforced (e.g., safe-reviewer cannot edit files)

**What You'll Learn:**
- How `context: fork` creates an isolated execution environment that prevents a skill from polluting the main session
- How `allowed-tools` restricts what a skill can do, enforcing read-only or limited-write constraints
- How `argument-hint` provides a prompt so users know what parameter to supply when invoking the skill

**Reflection Questions:**
1. Why does the safe-reviewer need `context: fork`? What could go wrong without it?
2. If a skill needs to read files AND run tests but should never edit code, how would you configure allowed-tools?
3. When should a workflow be a skill vs a section in CLAUDE.md? What is the deciding factor?

---

### Exercise 2.2: Execution Mode Classifier

**The Problem:** Your team argues about when to use plan mode vs direct execution. Some developers use plan mode for everything (slow), others never use it (risky for complex tasks). You need a decision framework everyone can apply consistently.

**Your Task:**
1. Read the 10 task scenarios in scenarios.md
2. For each scenario, classify it as "plan mode," "direct execution," or "start direct, switch to plan"
3. Fill in the decision tree template with your reasoning for each classification
4. Compare your classifications with a partner or against the answer key
5. Identify the two most important factors that determine mode selection

**What You'll Learn:**
- That task complexity and reversibility are the primary factors, not personal preference
- That "start direct, switch to plan" is a legitimate third option for tasks that seem simple but reveal complexity
- How the Explore subagent (invoked with SHIFT+TAB) provides plan-mode depth without leaving the main session

**Reflection Questions:**
1. Which two factors were most predictive of your mode classifications?
2. Did any scenario surprise you, where your initial instinct was wrong? Why?
3. How would you teach this decision framework to a junior developer joining your team?

---

## Module 3: Iterative Refinement

> **Core Skill:** Getting better results through structured iteration rather than longer prompts

### Exercise 3.1: Data Transformer with Test-Driven Iteration

**The Problem:** You have a CSV file with 30 rows of dates in wildly inconsistent formats (March 5th 2024, 5/3/2024, 2024.03.05, 03-05-24, and more). You need a Python function that normalizes all of them to ISO 8601 format (YYYY-MM-DD). A test suite with 8 edge cases is provided.

**Your Task:**
1. Read the messy-dates.csv file and the test suite to understand the scope of the problem
2. Run the test suite against the empty transformer.py stub to confirm all 8 tests fail
3. Use Claude Code with test-driven iteration: tell Claude the test results and ask it to fix failures one category at a time
4. After each iteration, run the tests again and report the new results to Claude
5. Continue until all 8 tests pass, then verify against expected-output.csv

**What You'll Learn:**
- That test-driven iteration (run tests, report failures, fix, repeat) converges faster than describing the problem in prose
- That starting with concrete I/O examples (the CSV rows) produces better results than abstract specifications
- How incremental iteration catches edge cases that a single prompt misses entirely

**Reflection Questions:**
1. How many iterations did it take to pass all 8 tests? Could a single prompt have gotten there?
2. Which date format was hardest to normalize? Why did it require a separate iteration?
3. How would you apply test-driven iteration to a task that does not have a test suite (e.g., writing documentation)?

---

### Exercise 3.2: Technique Comparison

**The Problem:** Chapter 18 Lesson 5 describes three refinement techniques: concrete I/O examples, test-driven iteration, and the interview pattern. Each works best for different problems. You need to discover which technique fits which problem type through direct experience.

**Your Task:**
1. Solve problem-1 (JSON reshaping) using concrete I/O examples: provide sample input and desired output
2. Solve problem-2 (config parser) using test-driven iteration: run the test suite and iterate on failures
3. Solve problem-3 (API endpoint) using the interview pattern: have Claude ask you clarifying questions before generating code
4. Document which technique you used for each problem and rate its effectiveness (1-5)
5. Fill in the comparison template explaining when each technique is most appropriate

**What You'll Learn:**
- That concrete I/O examples excel when the transformation is clear but the implementation path is not
- That test-driven iteration works best when a correctness oracle (the test suite) already exists
- That the interview pattern is strongest when requirements are ambiguous and you need to surface assumptions before coding

**Reflection Questions:**
1. Did any technique work surprisingly well or poorly for its assigned problem?
2. What characteristics of a problem make it a good fit for the interview pattern?
3. If you could only use one technique for the rest of your career, which would you choose and why?

---

## Module 4: CI/CD Pipeline

> **Core Skill:** Running Claude Code in automated pipelines with structured output

### Exercise 4.1: Build a GitHub Actions Review Workflow

**The Problem:** Your team wants automated code review on every pull request. The review must produce structured JSON output matching a schema, post findings as PR comments, and respect the project's CLAUDE.md standards. The sample app has 3 endpoints, 2 of which contain deliberate bugs for the review to catch.

**Your Task:**
1. Examine the sample-app source code and identify the two deliberate bugs
2. Write the project's CLAUDE.md with CI-specific review standards (what to report, what to skip)
3. Complete the workflow-template.yml to trigger on PR comments containing "@claude review"
4. Configure the `-p` flag, `--output-format json`, and `--json-schema` using the provided review-schema.json
5. Add a step that posts the structured findings as a PR comment using `gh`
6. Test the workflow locally using `claude -p` with the same flags

**What You'll Learn:**
- That `-p` (print mode) is the only correct flag for non-interactive execution; there is no --batch or CLAUDE_HEADLESS
- How `--json-schema` forces output into a predictable structure that downstream scripts can parse with `jq`
- That CLAUDE.md provides CI-invoked Claude Code the same project context as an interactive session

**Reflection Questions:**
1. What happens if you forget the `-p` flag in a CI workflow? How would you diagnose the issue from the CI logs?
2. Why does the workflow need `--allowedTools` in CI when interactive mode asks for permission dynamically?
3. When would you use `--bare` mode in CI instead of letting Claude Code load the project's CLAUDE.md?

---

### Exercise 4.2: Debug a Broken Pipeline

**The Problem:** A teammate set up two GitHub Actions workflows for Claude Code integration, but both are failing. The review workflow produces unstructured output and posts duplicate comments. The test workflow hangs indefinitely. You have error logs from each failed run.

**Your Task:**
1. Read the broken-review.yml workflow and identify all three bugs (missing flag, wrong schema field, no duplicate avoidance)
2. Read the broken-tests.yml workflow and identify both bugs (missing tool permissions, wrong trigger event)
3. Use the pipeline logs to correlate each error message with its root cause
4. Fix all five bugs across both workflow files
5. Document each bug in the diagnosis template with the symptom, root cause, and fix

**What You'll Learn:**
- That CI debugging requires correlating log output with specific configuration lines, not trial-and-error
- That duplicate PR comments erode developer trust faster than any other CI anti-pattern
- How to read GitHub Actions log output to distinguish between "missing flag" and "wrong configuration" failures

**Reflection Questions:**
1. Which bug was hardest to identify from the logs alone? What additional information would have helped?
2. How does feeding prior review comments back into the next run prevent duplicates?
3. If you were designing a CI template for your team, which of these five bugs would you guard against with documentation vs automation?

---

## Module 5: Review Architecture

> **Core Skill:** Designing multi-pass review workflows that overcome single-session limitations

### Exercise 5.1: Build a Multi-Pass Review Script

**The Problem:** A pull request contains 8 changed files across three languages (TypeScript, Python, Terraform). A single Claude Code session reviewing all 8 files at once misses cross-file issues because the context is diluted. You need a review script that runs per-file analysis passes first, then a cross-file integration pass.

**Your Task:**
1. Examine the 8 sample PR files and note the three deliberate bugs (SQL injection in file 3, null dereference in file 6, broken interface contract between files 2 and 5)
2. Complete the review-template.sh script with per-file review passes using `claude -p`
3. Add a cross-file integration pass that receives all per-file findings as context
4. Configure review criteria specifying what to REPORT vs what to SKIP
5. Add confidence self-reporting fields to the structured output schema
6. Run the completed script and verify it catches all three bugs

**What You'll Learn:**
- That per-file passes catch local bugs (SQL injection, null dereference) while cross-file passes catch integration bugs (broken interface contracts)
- That each `claude -p` invocation is an independent session, providing natural session isolation
- How confidence self-reporting lets you prioritize human attention on findings Claude is least certain about

**Reflection Questions:**
1. Did the per-file pass or the cross-file pass catch the broken interface contract? Why?
2. How would you parallelize the per-file passes for faster execution on large PRs?
3. What confidence threshold would you set for auto-approving findings vs requiring human review?

---

### Exercise 5.2: Self-Review vs Independent Review

**The Problem:** Your team debates whether Claude Code should review its own generated code (self-review) or whether a separate instance should review it (independent review). You have buggy code files to test both approaches and measure the difference.

**Your Task:**
1. Ask Claude Code to generate a fix for the bugs in auth.ts, then immediately ask the same session to review the fix (self-review)
2. In a separate terminal, start a fresh Claude Code session and ask it to review the same code changes (independent review)
3. Count the findings from each approach: how many real bugs did each one catch?
4. Document the results in the comparison template with specific examples
5. Score both approaches using the provided rubric

**What You'll Learn:**
- That self-review catches fewer bugs because the generator session retains its reasoning context and is biased toward its own decisions
- That independent review surfaces assumptions the generator did not question, leading to higher finding counts
- That the difference is most pronounced for subtle bugs (race conditions, edge cases) and smallest for obvious bugs (syntax errors)

**Reflection Questions:**
1. How many additional findings did the independent review catch compared to self-review?
2. Which category of bug showed the largest gap between self-review and independent review?
3. In CI, how do you ensure that the review step is always independent from the generation step?

---

## Module 6: Session Mastery

> **Core Skill:** Managing long-running investigations and recovering from stale context

### Exercise 6.1: Multi-Day Investigation

**The Problem:** Your application has a performance regression that appeared after a deployment. The investigation will span multiple sessions because the root cause involves three interacting systems: the Express server, the database layer, and the cache layer. You need session management techniques to maintain context across days.

**Your Task:**
1. Start a named session: `claude --resume investigation-perf`
2. Investigate the server.ts file and document initial findings
3. Exit the session, then resume it: `claude --resume investigation-perf`
4. Continue the investigation into database.ts, building on prior findings
5. Fork the session to explore two hypotheses in parallel: `fork_session` or `/branch`
6. Compare the findings from both branches and write a root cause summary

**What You'll Learn:**
- That named sessions persist conversation history across terminal closures, preserving investigation context
- That fork_session creates parallel exploration branches from the same baseline, enabling safe hypothesis testing
- How to structure an investigation timeline so that each session picks up where the last one left off

**Reflection Questions:**
1. When you resumed the session, did Claude remember your prior findings? What was preserved and what was lost?
2. How did forking the session help you compare two hypotheses without losing your baseline?
3. At what point would you abandon a resumed session and start fresh with a written summary instead?

---

### Exercise 6.2: Debug Stale Context

**The Problem:** A developer resumed a Claude Code session after making significant changes to the codebase outside of Claude. The session is now giving advice based on stale file contents and outdated assumptions. You need to diagnose which parts of the context are stale and recover without losing the valid parts.

**Your Task:**
1. Read the session-log.txt to understand what Claude was told during the original session
2. Compare the before/ and after/ directories to identify what changed between sessions
3. List every assumption in the session log that is now invalid due to file changes
4. Apply the stale-context-checklist.md to determine whether to resume, compact, or start fresh
5. Write a "context update" prompt that informs a resumed session about all the changes

**What You'll Learn:**
- That stale tool results (file contents, test output, directory listings) are the primary cause of bad advice in resumed sessions
- That /compact re-reads CLAUDE.md from disk but does NOT re-read previously fetched file contents
- How to write a "context update" prompt that catches a resumed session up on changes without re-explaining everything from scratch

**Reflection Questions:**
1. How many assumptions in the session log became invalid after the file changes?
2. Would /compact have fixed the staleness issue, or is a fresh start required? Why?
3. What team practice could prevent stale-context bugs from affecting shared investigation sessions?

---

## Module 7: Capstones

> **Integration projects that combine techniques from all modules**

### Capstone A: Full Team Infrastructure

**The Problem:** A four-person team (frontend lead, backend engineer, DevOps specialist, QA engineer) is adopting Claude Code for a monorepo with four packages. They need a complete configuration infrastructure: CLAUDE.md hierarchy, path-scoped rules, shared skills, a CI review pipeline, and a multi-pass review workflow. Nothing exists yet.

**Your Task:**
1. Design and implement the three-level CLAUDE.md hierarchy for the team monorepo
2. Create path-scoped rules in .claude/rules/ for each package and concern (testing, security, API design, infrastructure)
3. Build three shared skills: a reviewer with context:fork, a test generator with argument-hint, and a documentation skill with allowed-tools restrictions
4. Create a GitHub Actions workflow that runs Claude Code review on PRs with structured JSON output
5. Write a multi-pass review script with per-file passes for each language plus a cross-file integration pass
6. Verify the complete setup with /memory and local -p runs
7. Document the setup in a team onboarding guide explaining what each file does and why

**What You'll Learn:**
- How to integrate all Chapter 18 techniques into a cohesive system
- That documentation of configuration reasoning is as important as the configuration itself
- How different team roles benefit from different parts of the infrastructure

**Reflection Questions:**
1. Which piece of the infrastructure would break first if it were removed? What has the highest coupling?
2. How would you onboard a fifth team member who has never used Claude Code?
3. What would you change about this setup after six months of daily use?

---

### Capstone B: Production CI Pipeline

**The Problem:** An open-source project with 15+ source files needs a production-grade CI pipeline that uses Claude Code for review, test generation, and documentation checks. The pipeline must handle cost constraints (API budget), avoid duplicate comments, produce structured output, and integrate with the project's existing test and lint infrastructure.

**Your Task:**
1. Create the project's CLAUDE.md with review standards, test conventions, and documentation requirements
2. Build a review workflow that triggers on PR events and produces structured JSON findings
3. Add duplicate comment avoidance by feeding prior review findings back into context
4. Create a test generation workflow that provides existing tests in context to avoid duplication
5. Add cost controls: use --max-turns to limit API usage per run
6. Create a nightly batch workflow for non-urgent technical debt analysis
7. Test all workflows locally with `claude -p` before committing the YAML

**What You'll Learn:**
- How to balance review quality against API cost constraints in a real budget
- That real-time review (blocking, for PR checks) and batch analysis (non-blocking, for reports) serve different purposes
- How to layer multiple CI workflows without them interfering with each other

**Reflection Questions:**
1. How did you allocate the API cost budget across the three workflows (review, test gen, nightly)?
2. What would happen if the duplicate avoidance step failed? How many redundant comments would accumulate?
3. If the project switched from GitHub Actions to GitLab CI, what would change and what would stay the same?

---

### Capstone C: Audit Your Own Setup

**The Problem:** You have been using Claude Code for your own projects. How well is your current configuration optimized? This capstone turns the lens on your actual setup, measuring it against Chapter 18 best practices and producing a concrete improvement plan.

**Your Task:**
1. Run the audit checklist against your own Claude Code configuration (or set one up from scratch if you have none)
2. Score each category: configuration hierarchy, rules organization, skills, CI integration, review workflow, session management
3. For each category scoring below "Proficient," write a specific improvement action
4. Implement at least three improvements from your plan
5. Re-score after implementation and document the before/after difference

**What You'll Learn:**
- That auditing your own setup reveals gaps you did not know existed
- That the gap between "it works for me" and "it works for my team" is larger than expected
- How to prioritize improvements based on impact rather than implementing everything at once

**Reflection Questions:**
1. What was your lowest-scoring category? Were you surprised?
2. Which single improvement had the biggest impact on your daily workflow?
3. What would you add to the audit checklist based on your experience?

---

## Assessment Rubric

| Criteria | Beginner (1) | Developing (2) | Proficient (3) | Advanced (4) |
|----------|:---:|:---:|:---:|:---:|
| Configuration Accuracy | Settings do not take effect | Settings work but wrong scope | Correct scope and precedence for all levels | Optimized for team collaboration with documentation |
| Tool Selection | Uses wrong tool for the task | Correct tool, wrong configuration | Appropriate tool with correct configuration | Combines tools into complete engineering workflows |
| Diagnostic Skill | Cannot identify configuration issues | Finds issues but wrong root cause | Correct diagnosis using /memory, -p, test scripts | Proactively prevents issues with verification steps |
| Pipeline Quality | Pipeline does not run | Runs but produces wrong output | Correct output with structured JSON and error handling | Production-ready with duplicate avoidance and cost optimization |
| Review Design | Single-pass review only | Multiple passes but no session isolation | Per-file + cross-file passes with independent instances | Confidence-calibrated routing with specific review criteria |
| Session Management | Cannot resume or manage sessions | Resumes but loses context | Uses named sessions, fork, and compact effectively | Writes context-update prompts and knows when to start fresh |

---

## Certification Exam Connection

These exercises directly prepare you for the **Claude Certified Architect: Foundations** exam:

| Exam Domain | Task Statements | Exercises |
|-------------|----------------|-----------|
| Domain 3 (20%) | 3.1-3.6: CLAUDE.md hierarchy, skills, path rules, hooks, plan mode, CI/CD | Modules 1-4, Capstones A-B |
| Domain 4 (20%) | 4.6: Multi-pass review architecture | Module 5, Capstone A |
| Sample Questions | Q6 (path rules), Q10 (-p flag), Q11 (batch API), Q12 (plan mode) | Exercises 1.2, 4.1, 4.2, 2.2 |
| Exam Scenarios | S2 (Code Generation), S5 (Claude Code for CI) | Modules 3-4, Capstone B |
