"""WidgetCorp API - Main application entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import auth, users, orders
from .middleware import request_timing, error_handler

app = FastAPI(
    title="WidgetCorp API",
    version="2.0.0",
    description="Backend API for the WidgetCorp platform",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.middleware("http")(request_timing)
app.add_exception_handler(Exception, error_handler)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(orders.router, prefix="/api/orders", tags=["orders"])


@app.get("/health")
async def health_check():
    return {"status": "ok"}
