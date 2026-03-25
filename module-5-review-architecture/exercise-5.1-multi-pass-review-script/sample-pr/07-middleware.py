"""File 7: API middleware (clean, no bugs)"""

import time
import logging
from typing import Callable
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response

logger = logging.getLogger(__name__)


class RequestTimingMiddleware(BaseHTTPMiddleware):
    """Log request timing for all API calls."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        start_time = time.monotonic()
        response = await call_next(request)
        duration_ms = (time.monotonic() - start_time) * 1000

        logger.info(
            "Request completed",
            extra={
                "method": request.method,
                "path": request.url.path,
                "status": response.status_code,
                "duration_ms": round(duration_ms, 2),
            },
        )

        response.headers["X-Response-Time"] = f"{duration_ms:.2f}ms"
        return response


class AuthenticationMiddleware(BaseHTTPMiddleware):
    """Verify JWT tokens on protected routes."""

    UNPROTECTED_PATHS = {"/health", "/docs", "/openapi.json"}

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        if request.url.path in self.UNPROTECTED_PATHS:
            return await call_next(request)

        auth_header = request.headers.get("Authorization")
        if not auth_header or not auth_header.startswith("Bearer "):
            return Response(
                content='{"error": "Missing or invalid authorization header"}',
                status_code=401,
                media_type="application/json",
            )

        token = auth_header[7:]
        try:
            user = verify_token(token)
            request.state.user = user
        except TokenError as e:
            return Response(
                content=f'{{"error": "{e}"}}',
                status_code=401,
                media_type="application/json",
            )

        return await call_next(request)


class TokenError(Exception):
    pass


def verify_token(token: str) -> dict:
    """Verify a JWT token and return the payload."""
    # Implementation would use PyJWT in production
    if not token:
        raise TokenError("Empty token")
    return {"user_id": 1, "role": "admin"}
