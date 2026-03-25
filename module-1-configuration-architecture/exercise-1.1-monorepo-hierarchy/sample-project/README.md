# WidgetCorp Platform

A monorepo containing frontend, backend, and infrastructure packages.

## Team Members

### Priya (Frontend Lead)
- Prefers 2-space indentation in all files
- Wants functional React components with hooks only (no class components)
- Uses CSS Modules for styling
- Likes conventional commits format
- Personally uses Vim keybindings and wants terse error messages

### Marcus (Backend Engineer)
- Prefers explicit error handling over silent failures
- Follows PEP 8 strictly for Python code
- Requires type hints on all function signatures
- Uses pytest with fixtures for testing
- Personally prefers dark mode and verbose log output

### Leila (DevOps / Infrastructure)
- Requires all Terraform resources to have Name and Environment tags
- Wants remote state stored in S3 with DynamoDB locking
- Uses modules for reusable infrastructure components
- Prefers plan output review before any apply
- Personally uses a custom shell prompt and aliases

## Build Commands

- `pnpm install` -- install all dependencies
- `pnpm test` -- run tests across all packages
- `pnpm lint` -- lint all packages
- `pnpm build` -- build all packages

## Architecture

- **Frontend**: React 19 with TypeScript in `packages/web/`
- **Backend**: FastAPI with Pydantic v2 in `packages/api/`
- **Infrastructure**: Terraform with AWS provider in `packages/infra/`
