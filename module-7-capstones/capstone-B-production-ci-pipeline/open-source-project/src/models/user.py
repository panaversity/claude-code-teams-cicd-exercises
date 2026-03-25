"""User models."""

from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class UserBase(BaseModel):
    email: str
    name: str


class UserCreate(UserBase):
    password: str
    role: str = "viewer"


class User(UserBase):
    id: int
    role: str
    created_at: datetime
    is_active: bool = True

    class Config:
        from_attributes = True
