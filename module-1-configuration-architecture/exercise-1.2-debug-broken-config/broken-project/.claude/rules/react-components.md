---
paths:
  - "packages/web/src/**/*.tsx"
  - "packages/web/src/**/*.ts"
---

# React Component Conventions

## Component Structure
- Use functional components with hooks (no class components)
- Define TypeScript interfaces for all props
- Export components as default exports
- Co-locate styles using CSS Modules

## Naming
- Components: PascalCase (Button.tsx, UserProfile.tsx)
- Hooks: camelCase with `use` prefix (useAuth.ts, useDebounce.ts)
- Utilities: camelCase (formatDate.ts, validateEmail.ts)

## State Management
- Use React hooks for local state
- Use context for shared state within a feature
- Avoid prop drilling deeper than 3 levels

## Performance
- Memoize expensive computations with useMemo
- Memoize callbacks with useCallback when passed as props
- Use React.lazy for route-level code splitting
