---
paths:
  - "packages/api/src/**/*.py"
---

# API Conventions (FastAPI)

## Endpoint Design
- Use APIRouter for route grouping
- All endpoints must have OpenAPI docstrings
- Use Pydantic v2 models for request and response schemas
- Return appropriate HTTP status codes (201 for creation, 404 for not found)

## Error Handling
- Use HTTPException for expected errors
- Use custom exception handlers for unexpected errors
- All error responses must follow RFC 7807 Problem Details format
- Log all 500-level errors with full stack trace

## Database Access
- Use SQLAlchemy 2.0 async syntax
- Use parameterized queries exclusively (never string concatenation)
- Wrap multi-step operations in transactions
- Use connection pooling with appropriate limits

## Authentication
- All endpoints require authentication except health checks
- Use dependency injection for auth via Depends()
- Role-based access control with admin, editor, viewer roles
- JWT tokens with short expiration and refresh tokens
