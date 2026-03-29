import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock admin user
const adminUser = {
  id: 1,
  openId: "admin-user",
  email: "admin@example.com",
  name: "Admin User",
  loginMethod: "manus",
  role: "admin" as const,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

// Mock regular user
const regularUser = {
  id: 2,
  openId: "regular-user",
  email: "user@example.com",
  name: "Regular User",
  loginMethod: "manus",
  role: "user" as const,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

function createMockContext(user: typeof adminUser | typeof regularUser | null): TrpcContext {
  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Admin Panel - Products", () => {
  it("should allow admin to create a product", async () => {
    const ctx = createMockContext(adminUser);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.create({
      name: "Test Product",
      price: "100 TL",
      image: "https://example.com/image.jpg",
      category: "tank-pad",
      description: "Test description",
      shopierUrl: "https://shopier.com/test",
    });

    expect(result).toHaveProperty("success", true);
  });

  it("should deny regular user from creating a product", async () => {
    const ctx = createMockContext(regularUser);
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.products.create({
        name: "Test Product",
        price: "100 TL",
        image: "https://example.com/image.jpg",
        category: "tank-pad",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect((error as Error).message).toContain("Admin yetki gerekli");
    }
  });

  it("should allow anyone to list products", async () => {
    const ctx = createMockContext(null);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.products.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Admin Panel - Categories", () => {
  it("should allow admin to create a category", async () => {
    const ctx = createMockContext(adminUser);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.categories.create({
      id: "test-category",
      name: "Test Category",
      description: "Test category description",
    });

    expect(result).toHaveProperty("success", true);
  });

  it("should deny regular user from creating a category", async () => {
    const ctx = createMockContext(regularUser);
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.categories.create({
        id: "test-category",
        name: "Test Category",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect((error as Error).message).toContain("Admin yetki gerekli");
    }
  });

  it("should allow anyone to list categories", async () => {
    const ctx = createMockContext(null);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.categories.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
