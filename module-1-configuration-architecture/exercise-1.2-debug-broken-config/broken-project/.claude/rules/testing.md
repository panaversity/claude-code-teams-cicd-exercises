---
paths:
  - "*.test.ts"
  - "*.test.tsx"
  - "test_*.py"
---

# Testing Conventions

## TypeScript Tests
- Use Jest with React Testing Library for component tests
- Use `describe` blocks grouped by feature or component
- Test both success and error paths
- Use snapshot testing sparingly (only for stable UI components)
- Mock external dependencies with `jest.mock()`

## Python Tests
- Use pytest with fixtures defined in conftest.py
- Use `@pytest.mark.asyncio` for async test functions
- Group related tests in classes prefixed with `Test`
- Use parametrize for testing multiple inputs

## Coverage
- Minimum 80% line coverage for all packages
- New code must not decrease overall coverage
- Critical paths (auth, payments) require 95% coverage
