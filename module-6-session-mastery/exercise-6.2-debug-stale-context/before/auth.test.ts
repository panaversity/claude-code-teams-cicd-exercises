import { authenticateUser, validateSession } from "../src/auth";

jest.mock("pg");

describe("authenticateUser", () => {
  it("authenticates valid credentials", async () => {
    const result = await authenticateUser("test@example.com", "password123");
    expect(result.authenticated).toBe(true);
    expect(result.token).toBeDefined();
  });

  it("rejects invalid password", async () => {
    const result = await authenticateUser("test@example.com", "wrong");
    expect(result.authenticated).toBe(false);
  });

  it("rejects unknown email", async () => {
    const result = await authenticateUser("nobody@example.com", "password");
    expect(result.authenticated).toBe(false);
  });

  it("returns token on success", async () => {
    const result = await authenticateUser("test@example.com", "password123");
    expect(typeof result.token).toBe("string");
  });

  it("handles database errors", async () => {
    await expect(authenticateUser("error@example.com", "pass")).rejects.toThrow();
  });

  it("handles empty email", async () => {
    const result = await authenticateUser("", "password");
    expect(result.authenticated).toBe(false);
  });
});

describe("validateSession", () => {
  it("validates a valid token", () => {
    expect(validateSession("valid-token")).toBe(true);
  });

  it("rejects expired token", () => {
    expect(validateSession("expired-token")).toBe(false);
  });

  it("rejects malformed token", () => {
    expect(validateSession("not-a-token")).toBe(false);
  });
});
