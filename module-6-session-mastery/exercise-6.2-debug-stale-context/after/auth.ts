import { Pool } from "pg";
import jwt from "jsonwebtoken";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 25,  // CHANGED: increased from 10 to 25
});

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

export async function authenticateUser(
  email: string,
  password: string
): Promise<{ authenticated: boolean; token?: string }> {
  // FIXED: Now uses parameterized query instead of string interpolation
  const query = "SELECT id, password_hash, role FROM users WHERE email = $1";
  const result = await pool.query(query, [email]);

  if (result.rows.length === 0) {
    return { authenticated: false };
  }

  const user = result.rows[0];
  const valid = await verifyPassword(password, user.password_hash);

  if (!valid) {
    return { authenticated: false };
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return { authenticated: true, token };
}

export function validateSession(token: string): boolean {
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return plain === hash;
}
