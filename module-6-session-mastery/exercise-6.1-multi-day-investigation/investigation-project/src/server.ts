import express from "express";
import { getOrdersWithDetails } from "./database";
import { getCachedResponse, setCachedResponse } from "./cache";

const app = express();
app.use(express.json());

/**
 * GET /api/orders -- Returns all orders with full details.
 *
 * PERFORMANCE ISSUE: This endpoint was fast (50ms) until recently.
 * After the last deployment, it now takes 800ms+.
 *
 * The root cause involves two interacting problems:
 * 1. The database layer has an N+1 query pattern (loads each order's
 *    items in a separate query instead of a JOIN)
 * 2. The cache layer has a broken invalidation mechanism that causes
 *    cache misses on every request, forcing the N+1 queries to run
 *    every time instead of being served from cache
 *
 * Before the deployment, the N+1 was masked by the cache. The broken
 * cache invalidation exposed the underlying database performance issue.
 */
app.get("/api/orders", async (req, res) => {
  const cacheKey = `orders:${req.query.page || 1}`;

  // Try cache first
  const cached = getCachedResponse(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = 20;
    const offset = (page - 1) * limit;

    // This call is slow due to N+1 queries in the database layer
    const orders = await getOrdersWithDetails(limit, offset);

    const response = {
      orders,
      page,
      total: orders.length,
    };

    // Cache the response (but the cache is broken, so this doesn't help)
    setCachedResponse(cacheKey, response, 300);

    res.json(response);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
