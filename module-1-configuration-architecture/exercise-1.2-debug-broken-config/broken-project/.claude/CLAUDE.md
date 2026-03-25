# WidgetCorp Platform

A monorepo with frontend (React), backend (FastAPI), and infrastructure (Terraform).

## Build Commands

- `pnpm install` -- Install all dependencies
- `pnpm test` -- Run all tests
- `pnpm lint` -- Lint all packages
- `pnpm build` -- Build all packages

## Team Standards

- All code must pass linting before commit
- All API changes require corresponding tests
- Infrastructure changes require `terraform plan` review before apply
- Use conventional commits for all commit messages
- PRs require at least one approval before merge
