import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { products, categories, InsertProduct, InsertCategory } from "../drizzle/schema";
import { eq } from "drizzle-orm";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Ürün yönetim API'si
  products: router({
    // Tüm ürünleri listele (public)
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return await db.select().from(products);
    }),

    // Ürün detayı (public)
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;
        const result = await db.select().from(products).where(eq(products.id, input.id));
        return result[0] || null;
      }),

    // Kategori bazlı ürünler (public)
    getByCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        return await db.select().from(products).where(eq(products.category, input.category));
      }),

    // Ürün oluştur (admin)
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        price: z.string().min(1),
        oldPrice: z.string().optional(),
        image: z.string().min(1),
        category: z.string().min(1),
        badge: z.enum(["yeni", "popüler", "fırsat", "indirim"]).optional(),
        shopierUrl: z.string().optional(),
        trendyolUrl: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Admin yetki gerekli");
        }
        const db = await getDb();
        if (!db) throw new Error("Veritabanı bağlantısı yok");

        const newProduct: InsertProduct = {
          ...input,
          badge: input.badge || undefined,
        };

        await db.insert(products).values(newProduct);
        return { success: true, ...input };
      }),

    // Ürün güncelle (admin)
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        price: z.string().optional(),
        oldPrice: z.string().optional(),
        image: z.string().optional(),
        category: z.string().optional(),
        badge: z.enum(["yeni", "popüler", "fırsat", "indirim"]).optional(),
        shopierUrl: z.string().optional(),
        trendyolUrl: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Admin yetki gerekli");
        }
        const db = await getDb();
        if (!db) throw new Error("Veritabanı bağlantısı yok");

        const { id, ...updateData } = input;
        await db.update(products).set(updateData).where(eq(products.id, id));
        return { success: true };
      }),

    // Ürün sil (admin)
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Admin yetki gerekli");
        }
        const db = await getDb();
        if (!db) throw new Error("Veritabanı bağlantısı yok");

        await db.delete(products).where(eq(products.id, input.id));
        return { success: true };
      }),
  }),

  // Kategori yönetim API'si
  categories: router({
    // Tüm kategorileri listele (public)
    list: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return [];
      return await db.select().from(categories);
    }),

    // Kategori oluştur (admin)
    create: protectedProcedure
      .input(z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        description: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Admin yetki gerekli");
        }
        const db = await getDb();
        if (!db) throw new Error("Veritabanı bağlantısı yok");

        const newCategory: InsertCategory = input;
        await db.insert(categories).values(newCategory);
        return { success: true, id: input.id };
      }),

    // Kategori güncelle (admin)
    update: protectedProcedure
      .input(z.object({
        id: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Admin yetki gerekli");
        }
        const db = await getDb();
        if (!db) throw new Error("Veritabanı bağlantısı yok");

        const { id, ...updateData } = input;
        await db.update(categories).set(updateData).where(eq(categories.id, id));
        return { success: true };
      }),

    // Kategori sil (admin)
    delete: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Admin yetki gerekli");
        }
        const db = await getDb();
        if (!db) throw new Error("Veritabanı bağlantısı yok");

        await db.delete(categories).where(eq(categories.id, input.id));
        return { success: true };
      }),
  })
});

export type AppRouter = typeof appRouter;
