"""User management API endpoints."""

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional
from datetime import datetime

from .database import get_db_session
from .auth import get_current_user, User

router = APIRouter(prefix="/users", tags=["users"])


class UserCreate(BaseModel):
    """Schema for creating a new user."""

    email: EmailStr
    name: str = Field(min_length=1, max_length=100)
    role: str = Field(default="viewer", pattern="^(admin|editor|viewer)$")


class UserResponse(BaseModel):
    """Schema for user API responses."""

    id: int
    email: str
    name: str
    role: str
    created_at: datetime
    is_active: bool


class UserUpdate(BaseModel):
    """Schema for updating user fields."""

    name: Optional[str] = Field(None, min_length=1, max_length=100)
    role: Optional[str] = Field(None, pattern="^(admin|editor|viewer)$")
    is_active: Optional[bool] = None


@router.get("/", response_model=list[UserResponse])
async def list_users(
    skip: int = 0,
    limit: int = 20,
    db: AsyncSession = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
) -> list[UserResponse]:
    """List all users with pagination."""
    query = "SELECT * FROM users WHERE is_active = true ORDER BY created_at DESC LIMIT :limit OFFSET :skip"
    result = await db.execute(query, {"limit": limit, "skip": skip})
    return [UserResponse(**row) for row in result.fetchall()]


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: int,
    db: AsyncSession = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
) -> UserResponse:
    """Get a single user by ID."""
    query = "SELECT * FROM users WHERE id = :user_id"
    result = await db.execute(query, {"user_id": user_id})
    user = result.fetchone()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with id {user_id} not found",
        )
    return UserResponse(**user)


@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_data: UserCreate,
    db: AsyncSession = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
) -> UserResponse:
    """Create a new user. Requires admin role."""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can create users",
        )
    query = """
        INSERT INTO users (email, name, role, created_at, is_active)
        VALUES (:email, :name, :role, :created_at, :is_active)
        RETURNING *
    """
    result = await db.execute(
        query,
        {
            "email": user_data.email,
            "name": user_data.name,
            "role": user_data.role,
            "created_at": datetime.utcnow(),
            "is_active": True,
        },
    )
    await db.commit()
    return UserResponse(**result.fetchone())


@router.patch("/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: int,
    user_data: UserUpdate,
    db: AsyncSession = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
) -> UserResponse:
    """Update user fields. Admins can update any user; others can only update themselves."""
    if current_user.role != "admin" and current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own profile",
        )

    updates = user_data.model_dump(exclude_unset=True)
    if not updates:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No fields to update",
        )

    set_clauses = ", ".join(f"{key} = :{key}" for key in updates.keys())
    query = f"UPDATE users SET {set_clauses} WHERE id = :user_id RETURNING *"
    updates["user_id"] = user_id

    result = await db.execute(query, updates)
    updated_user = result.fetchone()
    if not updated_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with id {user_id} not found",
        )
    await db.commit()
    return UserResponse(**updated_user)
