import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { createApp } from "../src/index";
import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

const app = createApp();

describe("Gym API", () => {
  let token: string;

  beforeAll(async () => {
    await prisma.user.deleteMany({ where: { username: "gymuser" } });
    await prisma.user.create({
      data: { username: "gymuser", password: await bcrypt.hash("secret123", 10) },
    });
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: "gymuser", password: "secret123" });
    token = res.body.token;
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { username: "gymuser" } });
    await prisma.$disconnect();
  });

  it("registers a user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ username: "newgym", password: "secret123" });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeTypeOf("string");
    await prisma.user.deleteMany({ where: { username: "newgym" } });
  });

  it("lists plans", async () => {
    const res = await request(app).get("/api/plans");
    expect(res.status).toBe(200);
    expect(res.body.plans.length).toBeGreaterThan(0);
  });

  it("requires auth for orders", async () => {
    const res = await request(app).get("/api/orders");
    expect(res.status).toBe(401);
  });

  it("lists orders for authenticated user", async () => {
    const res = await request(app)
      .get("/api/orders")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.orders)).toBe(true);
  });
});
