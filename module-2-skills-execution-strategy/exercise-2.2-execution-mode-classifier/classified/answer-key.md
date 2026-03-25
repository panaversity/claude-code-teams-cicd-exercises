# Answer Key: Execution Mode Classifications

Check your answers against these expert classifications. Disagreements are learning opportunities, not failures.

| Scenario | Mode | Rationale |
|----------|------|-----------|
| 1 (Typo fix) | Direct Execution | Single-line change, fully reversible, no ambiguity |
| 2 (OAuth2 refactor) | Plan Mode | Multi-system changes, undecided library, irreversible architectural decisions |
| 3 (New endpoint) | Direct Execution | Follows existing pattern, single file, existing column, low risk |
| 4 (Jest to Vitest) | Plan Mode | 47 files affected, API mapping required, custom configs need analysis first |
| 5 (Form validation) | Direct Execution | Clear requirements, isolated to one component, easily tested |
| 6 (Performance regression) | Plan Mode | Root cause unknown, multiple suspects, investigation before action |
| 7 (CVE dependency update) | Hybrid | Seems simple (version bump), but 12 usage sites could have breaking changes |
| 8 (Notification service) | Plan Mode | Greenfield design, multiple integration points, architectural decisions needed |
| 9 (Column rename) | Hybrid | Seems mechanical, but production data migration adds risk that needs planning |
| 10 (Loading spinner) | Direct Execution | Existing component, existing icon, clear prop, low complexity |

## Key Factors

1. **Task complexity and scope of change**: Tasks touching 1-2 files with clear requirements favor direct execution. Tasks touching 5+ files or requiring architectural decisions favor plan mode.

2. **Reversibility and risk**: If a mistake can be easily undone (git revert, undo edit), direct execution is fine. If a mistake affects production data or makes irreversible architectural commitments, plan mode provides the exploration phase needed to avoid costly errors.

## Common Disagreements

- **Scenario 7 (CVE update)**: Many classify this as Direct because it is "just a version bump." But lodash API changes between minor versions have historically broken projects. The hybrid approach starts with the update and switches to plan mode if tests reveal breakage.

- **Scenario 9 (Column rename)**: The code changes are mechanical, but the database migration for 50K production rows requires a plan. A migration that locks the table for too long can cause downtime.
