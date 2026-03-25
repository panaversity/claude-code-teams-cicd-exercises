import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { db } from "../database";

// Security Issue 1: Hardcoded secret key
const JWT_SECRET = "FAKE-jwt-secret-for-exercise-do-not-use-in-production";

// Security Issue 2: No rate limiting on login attempts
export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  // Security Issue 3: SQL injection vulnerability
  const query = `SELECT * FROM users WHERE email = '${email}'`;
  const result = await db.query(query);

  if (result.rows.length === 0) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const user = result.rows[0];
  const validPassword = await bcrypt.compare(password, user.password_hash);

  if (!validPassword) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  // Security Issue 4: Token never expires
  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET
  );

  // Security Issue 5: Sending password hash in response
  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      password_hash: user.password_hash,
    },
  });
}

export async function register(req: Request, res: Response): Promise<void> {
  const { email, name, password } = req.body;

  // Security Issue 6: No input validation on email format
  // Security Issue 7: No password strength requirements
  const passwordHash = await bcrypt.hash(password, 10);

  const query = `
    INSERT INTO users (email, name, password_hash, role)
    VALUES ($1, $2, $3, 'viewer')
    RETURNING id, email, name, role
  `;

  try {
    const result = await db.query(query, [email, name, passwordHash]);
    const newUser = result.rows[0];

    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET
    );

    res.status(201).json({ token, user: newUser });
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      error.message.includes("unique_violation")
    ) {
      res.status(409).json({ error: "Email already registered" });
      return;
    }
    // Security Issue 8: Leaking internal error details to client
    res.status(500).json({ error: (error as Error).message });
  }
}

export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid authorization header" });
    return;
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: number;
      email: string;
      role: string;
    };
    (req as any).user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as any).user;
    if (!user || !roles.includes(user.role)) {
      res.status(403).json({ error: "Insufficient permissions" });
      return;
    }
    next();
  };
}
