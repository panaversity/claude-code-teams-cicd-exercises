/**
 * Database access layer for orders.
 *
 * PERFORMANCE BUG: N+1 query pattern.
 *
 * getOrdersWithDetails first fetches all orders, then for EACH order,
 * runs a separate query to fetch its items. For 20 orders, this means
 * 21 database queries (1 for orders + 20 for items) instead of 1-2
 * queries using a JOIN.
 *
 * With 20 orders and ~15ms per query, this adds 300ms of unnecessary
 * latency. Previously masked by caching, now exposed because the cache
 * is broken.
 */

import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://localhost:5432/orders",
  max: 20,
});

interface Order {
  id: string;
  customerId: string;
  status: string;
  total: number;
  createdAt: Date;
  items: OrderItem[];
}

interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export async function getOrdersWithDetails(
  limit: number,
  offset: number
): Promise<Order[]> {
  // Step 1: Fetch orders (1 query)
  const ordersResult = await pool.query(
    `SELECT id, customer_id, status, total, created_at
     FROM orders
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  const orders: Order[] = [];

  // Step 2: For EACH order, fetch its items (N queries)
  // THIS IS THE N+1 PATTERN
  for (const row of ordersResult.rows) {
    const itemsResult = await pool.query(
      `SELECT id, product_name, quantity, unit_price
       FROM order_items
       WHERE order_id = $1`,
      [row.id]
    );

    orders.push({
      id: row.id,
      customerId: row.customer_id,
      status: row.status,
      total: row.total,
      createdAt: row.created_at,
      items: itemsResult.rows.map((item) => ({
        id: item.id,
        productName: item.product_name,
        quantity: item.quantity,
        unitPrice: item.unit_price,
      })),
    });
  }

  return orders;
}

/**
 * This is what the query SHOULD look like (single query with JOIN):
 *
 * SELECT o.id, o.customer_id, o.status, o.total, o.created_at,
 *        oi.id as item_id, oi.product_name, oi.quantity, oi.unit_price
 * FROM orders o
 * LEFT JOIN order_items oi ON oi.order_id = o.id
 * ORDER BY o.created_at DESC
 * LIMIT $1 OFFSET $2
 */
