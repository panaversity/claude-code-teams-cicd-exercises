# Execution Mode Scenarios

Classify each scenario as: **Plan Mode**, **Direct Execution**, or **Hybrid** (start direct, switch to plan if complexity emerges).

---

## Scenario 1: Fix a Typo in a README

A team member noticed a typo in the project README. The word "recieve" should be "receive" on line 45. No other changes needed.

---

## Scenario 2: Refactor Authentication to Support OAuth2

The current authentication system uses username/password only. The team wants to add OAuth2 support with Google and GitHub providers. This requires changes to the auth module, database schema, frontend login flow, and environment configuration. The team has not decided on an OAuth library yet.

---

## Scenario 3: Add a New API Endpoint for User Preferences

The API needs a new `/users/:id/preferences` endpoint that reads and writes a JSON blob stored in an existing `user_preferences` column. The column already exists in the database. The endpoint follows the same pattern as the existing `/users/:id` endpoint.

---

## Scenario 4: Migrate from Jest to Vitest

The frontend test suite uses Jest. The team wants to migrate to Vitest for faster execution. There are 47 test files and 3 custom Jest configurations. Some tests use Jest-specific APIs (jest.mock, jest.spyOn) that need to be mapped to Vitest equivalents.

---

## Scenario 5: Add Input Validation to an Existing Form

A React form component submits user data without client-side validation. Add email format validation, password strength check (min 8 chars, one number, one special char), and a name field that rejects empty strings. The form component already exists with proper state management.

---

## Scenario 6: Investigate a Performance Regression

The API response time for `/users` jumped from 50ms to 800ms after last week's deployment. No one knows which change caused it. The deployment included changes to the database query layer, caching configuration, and a new middleware for request logging.

---

## Scenario 7: Update a Dependency to Fix a CVE

A security scan flagged `lodash@4.17.20` with a prototype pollution CVE. The fix is to update to `lodash@4.17.21`. The project uses lodash in 12 files, all with standard utility functions (get, set, merge, cloneDeep).

---

## Scenario 8: Design a New Microservice for Notifications

The team needs a notification service that handles email, SMS, and push notifications. It must integrate with the existing event bus, support templates, handle retry logic for failed deliveries, and provide delivery status tracking. No code exists yet.

---

## Scenario 9: Rename a Database Column

The `users` table has a column `fname` that should be renamed to `first_name`. The column is referenced in 8 source files, 3 test files, and 2 migration files. The database has 50,000 rows in production.

---

## Scenario 10: Add a Loading Spinner to a Button Component

The Button component should show a spinner icon when `loading={true}` is passed as a prop. The spinner SVG already exists in the project's icon library. The component already accepts a `disabled` prop that should be set to true while loading.

---

## Your Classifications

| Scenario | Mode | Rationale |
|----------|------|-----------|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |
| 8 | | |
| 9 | | |
| 10 | | |
