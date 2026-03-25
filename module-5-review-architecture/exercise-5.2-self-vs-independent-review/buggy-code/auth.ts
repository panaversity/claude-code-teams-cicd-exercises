import { Pool, PoolClient } from "pg";

interface AuthResult {
  authenticated: boolean;
  userId?: number;
  token?: string;
  error?: string;
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
});

export async function authenticateUser(
  email: string,
  password: string
): Promise<AuthResult> {
  // BUG 1: SQL injection. Email is interpolated directly into the query.
  const query = `SELECT id, password_hash, role FROM users WHERE email = '${email}'`;

  // BUG 2: Connection is acquired but never released if an error occurs
  // between acquire and release. The pool will eventually run out of connections.
  const client: PoolClient = await pool.connect();

  try {
    const result = await client.query(query);

    if (result.rows.length === 0) {
      return { authenticated: false, error: "User not found" };
    }

    const user = result.rows[0];
    const passwordValid = await verifyPassword(password, user.password_hash);

    if (!passwordValid) {
      return { authenticated: false, error: "Invalid password" };
    }

    // BUG 3: Missing null check. user.role could be null in the database
    // (legacy users have no role assigned). Passing null to generateToken
    // will cause a runtime error when it tries to call .toUpperCase() on null.
    const token = generateToken(user.id, user.role);

    return { authenticated: true, userId: user.id, token };
  } finally {
    client.release();
  }
}

export async function validateSession(token: string): Promise<boolean> {
  if (!token) return false;

  try {
    const payload = decodeToken(token);
    if (payload.exp < Date.now() / 1000) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function generateToken(userId: number, role: string): string {
  // role.toUpperCase() will throw if role is null
  const payload = {
    sub: userId,
    role: role.toUpperCase(),
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600,
  };
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

function decodeToken(token: string): { sub: number; role: string; exp: number } {
  return JSON.parse(Buffer.from(token, "base64").toString());
}

async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  // Simplified for exercise - would use bcrypt in production
  return plain === hash;
}
