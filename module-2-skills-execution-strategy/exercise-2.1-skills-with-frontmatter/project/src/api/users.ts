import { Request, Response } from "express";
import { db } from "../database";
import { requireAuth, requireRole } from "./auth";

interface User {
  id: number;
  email: string;
  name: string;
  role: "admin" | "editor" | "viewer";
  created_at: Date;
  is_active: boolean;
}

interface CreateUserRequest {
  email: string;
  name: string;
  role?: "admin" | "editor" | "viewer";
}

interface UpdateUserRequest {
  name?: string;
  role?: "admin" | "editor" | "viewer";
  is_active?: boolean;
}

export async function listUsers(req: Request, res: Response): Promise<void> {
  const page = parseInt(req.query.page as string) || 1;
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
  const offset = (page - 1) * limit;

  const countResult = await db.query(
    "SELECT COUNT(*) FROM users WHERE is_active = true"
  );
  const total = parseInt(countResult.rows[0].count);

  const result = await db.query(
    `SELECT id, email, name, role, created_at, is_active
     FROM users
     WHERE is_active = true
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  res.json({
    users: result.rows,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
}

export async function getUser(req: Request, res: Response): Promise<void> {
  const userId = parseInt(req.params.id);

  if (isNaN(userId)) {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  const result = await db.query(
    "SELECT id, email, name, role, created_at, is_active FROM users WHERE id = $1",
    [userId]
  );

  if (result.rows.length === 0) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(result.rows[0]);
}

export async function createUser(req: Request, res: Response): Promise<void> {
  const { email, name, role = "viewer" }: CreateUserRequest = req.body;

  if (!email || !name) {
    res.status(400).json({ error: "Email and name are required" });
    return;
  }

  const validRoles = ["admin", "editor", "viewer"];
  if (!validRoles.includes(role)) {
    res.status(400).json({ error: `Role must be one of: ${validRoles.join(", ")}` });
    return;
  }

  try {
    const result = await db.query(
      `INSERT INTO users (email, name, role, is_active, created_at)
       VALUES ($1, $2, $3, true, NOW())
       RETURNING id, email, name, role, created_at, is_active`,
      [email, name, role]
    );

    res.status(201).json(result.rows[0]);
  } catch (error: unknown) {
    if (error instanceof Error && error.message.includes("unique_violation")) {
      res.status(409).json({ error: "Email already exists" });
      return;
    }
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateUser(req: Request, res: Response): Promise<void> {
  const userId = parseInt(req.params.id);
  const updates: UpdateUserRequest = req.body;
  const currentUser = (req as any).user;

  if (isNaN(userId)) {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  if (currentUser.role !== "admin" && currentUser.userId !== userId) {
    res.status(403).json({ error: "You can only update your own profile" });
    return;
  }

  const fields: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (updates.name !== undefined) {
    fields.push(`name = $${paramIndex++}`);
    values.push(updates.name);
  }
  if (updates.role !== undefined) {
    if (currentUser.role !== "admin") {
      res.status(403).json({ error: "Only admins can change roles" });
      return;
    }
    fields.push(`role = $${paramIndex++}`);
    values.push(updates.role);
  }
  if (updates.is_active !== undefined) {
    if (currentUser.role !== "admin") {
      res.status(403).json({ error: "Only admins can deactivate users" });
      return;
    }
    fields.push(`is_active = $${paramIndex++}`);
    values.push(updates.is_active);
  }

  if (fields.length === 0) {
    res.status(400).json({ error: "No valid fields to update" });
    return;
  }

  values.push(userId);
  const query = `
    UPDATE users
    SET ${fields.join(", ")}
    WHERE id = $${paramIndex}
    RETURNING id, email, name, role, created_at, is_active
  `;

  const result = await db.query(query, values);

  if (result.rows.length === 0) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(result.rows[0]);
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
  const userId = parseInt(req.params.id);

  if (isNaN(userId)) {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  const result = await db.query(
    "UPDATE users SET is_active = false WHERE id = $1 RETURNING id",
    [userId]
  );

  if (result.rows.length === 0) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.status(204).send();
}
