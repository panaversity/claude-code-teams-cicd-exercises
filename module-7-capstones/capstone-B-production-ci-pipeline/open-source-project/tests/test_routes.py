"""Tests for API routes."""

import pytest
from httpx import AsyncClient


class TestHealth:
    @pytest.mark.asyncio
    async def test_health_returns_ok(self, client: AsyncClient):
        response = await client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "ok"


class TestUsers:
    @pytest.mark.asyncio
    async def test_get_user(self, client: AsyncClient, auth_headers):
        response = await client.get("/users/1", headers=auth_headers)
        assert response.status_code == 200

    @pytest.mark.asyncio
    async def test_get_invalid_user_id(self, client: AsyncClient, auth_headers):
        response = await client.get("/users/0", headers=auth_headers)
        assert response.status_code == 400

    @pytest.mark.asyncio
    async def test_create_user_requires_admin(self, client: AsyncClient, viewer_headers):
        response = await client.post(
            "/users",
            json={"email": "new@test.com", "name": "New", "password": "pass123"},
            headers=viewer_headers,
        )
        assert response.status_code == 403
