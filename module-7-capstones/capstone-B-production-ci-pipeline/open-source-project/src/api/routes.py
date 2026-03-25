"""API route handlers."""

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from ..models.user import User, UserCreate
from ..utils.auth import get_current_user

router = APIRouter()


class HealthResponse(BaseModel):
    status: str
    version: str


@router.get("/health", response_model=HealthResponse)
async def health():
    return HealthResponse(status="ok", version="1.0.0")


@router.get("/users/{user_id}")
async def get_user(user_id: int, current_user: User = Depends(get_current_user)):
    if user_id < 1:
        raise HTTPException(status_code=400, detail="Invalid user ID")
    return {"id": user_id, "name": "Example User"}


@router.post("/users")
async def create_user(data: UserCreate, current_user: User = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin required")
    return {"id": 1, **data.model_dump()}
