# Claude Code Setup Audit Checklist

Score each item: 0 (absent), 1 (beginner), 2 (developing), 3 (proficient), 4 (advanced)

## Category 1: Configuration Hierarchy

| Item | Score (0-4) | Notes |
|------|:-----------:|-------|
| User-level CLAUDE.md exists (~/.claude/CLAUDE.md) | | |
| Project-level CLAUDE.md exists (./CLAUDE.md or .claude/CLAUDE.md) | | |
| CLAUDE.md is under 200 lines (or split into rules) | | |
| Build commands documented in CLAUDE.md | | |
| Team coding standards documented | | |
| Architecture overview included | | |
| Directory-level CLAUDE.md for different packages (if monorepo) | | |
| @import used for reusable external docs | | |

**Category 1 Total: ___/32**

## Category 2: Rules Organization

| Item | Score (0-4) | Notes |
|------|:-----------:|-------|
| .claude/rules/ directory exists | | |
| Rules are split by topic (not one large file) | | |
| Path-scoped rules use correct glob patterns | | |
| Testing conventions have their own rules file | | |
| Security requirements have their own rules file | | |
| Path patterns are specific (no **/* catch-all) | | |
| /memory confirms all rules load correctly | | |

**Category 2 Total: ___/28**

## Category 3: Custom Skills

| Item | Score (0-4) | Notes |
|------|:-----------:|-------|
| At least one custom skill exists | | |
| Skills use context: fork where appropriate | | |
| Skills use allowed-tools for restrictions | | |
| Skills use argument-hint for parameters | | |
| Skills are documented with clear purpose | | |
| Personal skills in ~/.claude/skills/ (if needed) | | |

**Category 3 Total: ___/24**

## Category 4: CI/CD Integration

| Item | Score (0-4) | Notes |
|------|:-----------:|-------|
| CI workflow exists using claude -p | | |
| Structured output with --json-schema | | |
| --allowedTools specified for CI runs | | |
| Duplicate comment avoidance implemented | | |
| CLAUDE.md provides CI-specific context | | |
| Cost controls (--max-turns or equivalent) | | |
| ANTHROPIC_API_KEY in GitHub secrets (not hardcoded) | | |

**Category 4 Total: ___/28**

## Category 5: Review Workflow

| Item | Score (0-4) | Notes |
|------|:-----------:|-------|
| Multi-pass review (not single-pass only) | | |
| Per-file analysis passes | | |
| Cross-file integration pass | | |
| Confidence scoring in output | | |
| Specific review criteria (REPORT/SKIP lists) | | |
| Independent review sessions (not self-review) | | |

**Category 5 Total: ___/24**

## Category 6: Session Management

| Item | Score (0-4) | Notes |
|------|:-----------:|-------|
| Named sessions for ongoing investigations | | |
| Knowledge of --resume for session continuity | | |
| Knowledge of fork_session for parallel exploration | | |
| /compact used for long sessions | | |
| Context-update prompts for resumed sessions | | |
| Decision framework for resume vs fresh start | | |

**Category 6 Total: ___/24**

## Overall Score

| Category | Score | Max | Percentage |
|----------|:-----:|:---:|:----------:|
| 1. Configuration Hierarchy | | 32 | |
| 2. Rules Organization | | 28 | |
| 3. Custom Skills | | 24 | |
| 4. CI/CD Integration | | 28 | |
| 5. Review Workflow | | 24 | |
| 6. Session Management | | 24 | |
| **Total** | | **160** | |

## Rating Scale

| Percentage | Rating |
|:----------:|--------|
| 0-25% | Beginner: basic setup, significant gaps |
| 26-50% | Developing: good foundations, missing advanced features |
| 51-75% | Proficient: solid setup, room for optimization |
| 76-100% | Advanced: comprehensive, production-ready infrastructure |
