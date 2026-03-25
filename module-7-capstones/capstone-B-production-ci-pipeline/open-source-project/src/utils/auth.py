"""Authentication utilities."""

from typing import Optional
from fastapi import Request, HTTPException


class User:
    def __init__(self, id: int, email: str, role: str):
        self.id = id
        self.email = email
        self.role = role


async def get_current_user(request: Request) -> User:
    token = request.headers.get("Authorization", "").replace("Bearer ", "")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return User(id=1, email="user@example.com", role="admin")
