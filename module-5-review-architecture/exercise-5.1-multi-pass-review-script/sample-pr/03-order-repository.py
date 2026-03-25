"""File 3: Order database repository (contains SQL injection bug)"""

from typing import Optional
import asyncpg


class OrderRepository:
    def __init__(self, pool: asyncpg.Pool):
        self.pool = pool

    async def get_order(self, order_id: str) -> Optional[dict]:
        """Fetch an order by ID."""
        async with self.pool.acquire() as conn:
            return await conn.fetchrow(
                "SELECT * FROM orders WHERE id = $1", order_id
            )

    async def search_orders(self, customer_name: str) -> list[dict]:
        """Search orders by customer name.

        BUG: SQL injection vulnerability. The customer_name is interpolated
        directly into the query string instead of using parameterized queries.
        """
        async with self.pool.acquire() as conn:
            # SQL INJECTION BUG: string interpolation instead of parameterized query
            query = f"SELECT * FROM orders WHERE customer_name LIKE '%{customer_name}%' ORDER BY created_at DESC"
            return await conn.fetch(query)

    async def create_order(self, customer_id: str, items: list[dict]) -> dict:
        """Create a new order."""
        async with self.pool.acquire() as conn:
            return await conn.fetchrow(
                """INSERT INTO orders (customer_id, items, status, created_at)
                   VALUES ($1, $2::jsonb, 'pending', NOW())
                   RETURNING *""",
                customer_id,
                items,
            )

    async def update_status(self, order_id: str, status: str) -> Optional[dict]:
        """Update order status."""
        valid_statuses = {"pending", "confirmed", "shipped", "delivered", "cancelled"}
        if status not in valid_statuses:
            raise ValueError(f"Invalid status: {status}")

        async with self.pool.acquire() as conn:
            return await conn.fetchrow(
                "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *",
                status,
                order_id,
            )
