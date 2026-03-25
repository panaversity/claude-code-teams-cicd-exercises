"""Tests for user management endpoints."""

import pytest
from httpx import AsyncClient
from datetime import datetime


@pytest.fixture
def admin_user():
    """Create an admin user for testing."""
    return {
        "id": 1,
        "email": "admin@widgetcorp.com",
        "name": "Admin User",
        "role": "admin",
        "created_at": datetime.utcnow().isoformat(),
        "is_active": True,
    }


@pytest.fixture
def viewer_user():
    """Create a viewer user for testing."""
    return {
        "id": 2,
        "email": "viewer@widgetcorp.com",
        "name": "Viewer User",
        "role": "viewer",
        "created_at": datetime.utcnow().isoformat(),
        "is_active": True,
    }


@pytest.fixture
def new_user_data():
    """Valid data for creating a new user."""
    return {
        "email": "new@widgetcorp.com",
        "name": "New User",
        "role": "editor",
    }


class TestListUsers:
    """Tests for GET /users/."""

    @pytest.mark.asyncio
    async def test_list_users_returns_active_users(
        self, client: AsyncClient, admin_user
    ):
        response = await client.get("/users/", headers={"Authorization": "Bearer admin-token"})
        assert response.status_code == 200
        assert isinstance(response.json(), list)

    @pytest.mark.asyncio
    async def test_list_users_respects_pagination(
        self, client: AsyncClient, admin_user
    ):
        response = await client.get(
            "/users/?skip=0&limit=5",
            headers={"Authorization": "Bearer admin-token"},
        )
        assert response.status_code == 200
        assert len(response.json()) <= 5


class TestGetUser:
    """Tests for GET /users/{user_id}."""

    @pytest.mark.asyncio
    async def test_get_existing_user(self, client: AsyncClient, admin_user):
        response = await client.get(
            "/users/1", headers={"Authorization": "Bearer admin-token"}
        )
        assert response.status_code == 200
        assert response.json()["id"] == 1

    @pytest.mark.asyncio
    async def test_get_nonexistent_user_returns_404(
        self, client: AsyncClient, admin_user
    ):
        response = await client.get(
            "/users/99999", headers={"Authorization": "Bearer admin-token"}
        )
        assert response.status_code == 404


class TestCreateUser:
    """Tests for POST /users/."""

    @pytest.mark.asyncio
    async def test_admin_can_create_user(
        self, client: AsyncClient, admin_user, new_user_data
    ):
        response = await client.post(
            "/users/",
            json=new_user_data,
            headers={"Authorization": "Bearer admin-token"},
        )
        assert response.status_code == 201
        assert response.json()["email"] == new_user_data["email"]

    @pytest.mark.asyncio
    async def test_viewer_cannot_create_user(
        self, client: AsyncClient, viewer_user, new_user_data
    ):
        response = await client.post(
            "/users/",
            json=new_user_data,
            headers={"Authorization": "Bearer viewer-token"},
        )
        assert response.status_code == 403

    @pytest.mark.asyncio
    async def test_invalid_role_rejected(self, client: AsyncClient, admin_user):
        response = await client.post(
            "/users/",
            json={"email": "bad@test.com", "name": "Bad", "role": "superadmin"},
            headers={"Authorization": "Bearer admin-token"},
        )
        assert response.status_code == 422


class TestUpdateUser:
    """Tests for PATCH /users/{user_id}."""

    @pytest.mark.asyncio
    async def test_admin_can_update_any_user(self, client: AsyncClient, admin_user):
        response = await client.patch(
            "/users/2",
            json={"name": "Updated Name"},
            headers={"Authorization": "Bearer admin-token"},
        )
        assert response.status_code == 200

    @pytest.mark.asyncio
    async def test_user_can_update_own_profile(
        self, client: AsyncClient, viewer_user
    ):
        response = await client.patch(
            "/users/2",
            json={"name": "My New Name"},
            headers={"Authorization": "Bearer viewer-token"},
        )
        assert response.status_code == 200

    @pytest.mark.asyncio
    async def test_user_cannot_update_others(
        self, client: AsyncClient, viewer_user
    ):
        response = await client.patch(
            "/users/1",
            json={"name": "Hacked"},
            headers={"Authorization": "Bearer viewer-token"},
        )
        assert response.status_code == 403

    @pytest.mark.asyncio
    async def test_empty_update_rejected(self, client: AsyncClient, admin_user):
        response = await client.patch(
            "/users/1",
            json={},
            headers={"Authorization": "Bearer admin-token"},
        )
        assert response.status_code == 400
