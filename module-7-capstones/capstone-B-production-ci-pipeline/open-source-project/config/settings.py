"""Application settings."""

import os

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://localhost:5432/app")
JWT_SECRET = os.getenv("JWT_SECRET", "FAKE-dev-secret-for-exercise")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")
LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
MAX_UPLOAD_SIZE = int(os.getenv("MAX_UPLOAD_SIZE", "10485760"))
