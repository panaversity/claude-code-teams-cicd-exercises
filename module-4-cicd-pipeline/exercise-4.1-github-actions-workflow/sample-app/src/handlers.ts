import { Request, Response } from "express";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

// In-memory store for exercise purposes
const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "admin" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "viewer" },
  { id: 3, name: "Carol", email: "carol@example.com", role: "editor" },
];

let nextId = 4;

/**
 * GET /api/users -- List all users (no bugs here, this one is clean)
 */
export function getUsers(req: Request, res: Response): void {
  const { role } = req.query;

  let filtered = users;
  if (role && typeof role === "string") {
    filtered = users.filter((u) => u.role === role);
  }

  res.json({
    users: filtered,
    total: filtered.length,
  });
}

/**
 * POST /api/users -- Create a new user
 *
 * BUG: SQL injection style vulnerability. The name field is used directly
 * in a template string that gets logged and could be exploited. In a real
 * app with a database, this pattern would allow injection.
 */
export function createUser(req: Request, res: Response): void {
  const { name, email, role } = req.body;

  if (!name || !email) {
    res.status(400).json({ error: "Name and email are required" });
    return;
  }

  // BUG: No input sanitization. The name is used directly in a log template.
  // In a real app with a database, this would be a SQL/NoSQL injection vector.
  const logMessage = `INSERT INTO audit_log VALUES ('${name}', '${email}', NOW())`;
  console.log("Audit:", logMessage);

  const newUser: User = {
    id: nextId++,
    name,
    email,
    role: role || "viewer",
  };

  users.push(newUser);
  res.status(201).json(newUser);
}

/**
 * POST /api/calculate-discount -- Calculate discount for an order
 *
 * BUG: Logic error in discount calculation. When quantity is exactly 10,
 * the discount should be 10% but the boundary condition is wrong (uses >
 * instead of >=), so orders of exactly 10 items get 0% discount.
 * Also, the percentage calculation is inverted for the 20% tier.
 */
export function calculateDiscount(req: Request, res: Response): void {
  const { price, quantity } = req.body;

  if (typeof price !== "number" || typeof quantity !== "number") {
    res.status(400).json({ error: "Price and quantity must be numbers" });
    return;
  }

  if (price < 0 || quantity < 0) {
    res.status(400).json({ error: "Price and quantity must be non-negative" });
    return;
  }

  let discountPercent = 0;

  // BUG 1: Should be >= 10, not > 10. Orders of exactly 10 get no discount.
  if (quantity > 10) {
    discountPercent = 10;
  }

  // BUG 2: The multiplication is wrong. 0.20 * price * quantity gives the
  // discount AMOUNT, not the discounted price. Should subtract from total.
  if (quantity > 50) {
    discountPercent = 20;
  }

  const subtotal = price * quantity;
  const discount = (discountPercent / 100) * subtotal;
  const total = subtotal - discount;

  res.json({
    subtotal,
    discountPercent,
    discount,
    total,
  });
}
