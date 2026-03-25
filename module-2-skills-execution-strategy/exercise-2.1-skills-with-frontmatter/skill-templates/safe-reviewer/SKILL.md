---
# TODO: Add frontmatter fields
# Hint 1: This skill should run in an isolated context
# Hint 2: This skill should only be able to read files, not edit them
---

# Safe Reviewer

## Purpose

Review source code for security vulnerabilities without modifying any files.

## What to Look For

<!-- TODO: Add specific review criteria here -->
<!-- Consider: OWASP Top 10, hardcoded secrets, input validation, error handling -->

## Output Format

For each finding, report:
- **Severity**: critical / high / medium / low
- **File and line**: where the issue is
- **Description**: what the problem is
- **Recommendation**: how to fix it
