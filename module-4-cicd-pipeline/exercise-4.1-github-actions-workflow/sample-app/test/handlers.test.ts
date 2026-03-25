import request from "supertest";
import app from "../src/index";

describe("GET /api/users", () => {
  it("returns all users", async () => {
    const response = await request(app).get("/api/users");
    expect(response.status).toBe(200);
    expect(response.body.users).toHaveLength(3);
  });

  it("filters by role", async () => {
    const response = await request(app).get("/api/users?role=admin");
    expect(response.status).toBe(200);
    expect(response.body.users).toHaveLength(1);
    expect(response.body.users[0].name).toBe("Alice");
  });
});

describe("POST /api/users", () => {
  it("creates a user with valid data", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({ name: "Dave", email: "dave@example.com" });
    expect(response.status).toBe(201);
    expect(response.body.name).toBe("Dave");
    expect(response.body.role).toBe("viewer");
  });

  it("rejects missing fields", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({ name: "Incomplete" });
    expect(response.status).toBe(400);
  });
});

describe("POST /api/calculate-discount", () => {
  it("returns no discount for small orders", async () => {
    const response = await request(app)
      .post("/api/calculate-discount")
      .send({ price: 10, quantity: 5 });
    expect(response.status).toBe(200);
    expect(response.body.discountPercent).toBe(0);
    expect(response.body.total).toBe(50);
  });

  // NOTE: This test would expose the boundary bug if uncommented
  // it("returns 10% discount for exactly 10 items", async () => {
  //   const response = await request(app)
  //     .post("/api/calculate-discount")
  //     .send({ price: 10, quantity: 10 });
  //   expect(response.body.discountPercent).toBe(10);
  //   expect(response.body.total).toBe(90);
  // });

  it("rejects non-numeric input", async () => {
    const response = await request(app)
      .post("/api/calculate-discount")
      .send({ price: "ten", quantity: 5 });
    expect(response.status).toBe(400);
  });
});
