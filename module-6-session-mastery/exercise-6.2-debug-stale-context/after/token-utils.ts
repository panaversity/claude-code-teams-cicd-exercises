// NEW FILE: Created while session was suspended
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret";

export function generateAccessToken(userId: number, role: string): string {
  return jwt.sign({ userId, role, type: "access" }, JWT_SECRET, {
    expiresIn: "1h",
  });
}

export function generateRefreshToken(userId: number): string {
  return jwt.sign({ userId, type: "refresh" }, JWT_SECRET, {
    expiresIn: "7d",
  });
}

export function verifyToken(token: string): { userId: number; role?: string; type: string } {
  return jwt.verify(token, JWT_SECRET) as any;
}
