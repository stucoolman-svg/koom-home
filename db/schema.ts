import { sql } from "drizzle-orm";
import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  customer: text("customer").notNull(),
  email: text("email").notNull(),
  address: text("address").notNull(),
  items: text("items").notNull(),
  total: real("total").notNull(),
  status: text("status").notNull().default("Nouvelle"),
  deliveryDate: text("delivery_date"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const promotions = sqliteTable("promotions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  scope: text("scope").notNull(),
  target: text("target").notNull(),
  value: integer("value").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  startsAt: text("starts_at").notNull(),
  endsAt: text("ends_at").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const giftCards = sqliteTable("gift_cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  amount: real("amount").notNull(),
  balance: real("balance").notNull(),
  recipient: text("recipient").notNull(),
  email: text("email").notNull(),
  status: text("status").notNull().default("Active"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const productSettings = sqliteTable("product_settings", {
  slug: text("slug").primaryKey(),
  stock: integer("stock").notNull().default(0),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  priceOverride: real("price_override"),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const managedProducts = sqliteTable("managed_products", {
  slug: text("slug").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  detail: text("detail").notNull(),
  description: text("description").notNull(),
  price: real("price").notNull(),
  salePrice: real("sale_price"),
  stock: integer("stock").notNull().default(0),
  sizes: text("sizes").notNull().default("[]"),
  images: text("images").notNull().default("[]"),
  visible: integer("visible", { mode: "boolean" }).notNull().default(true),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const coupons = sqliteTable("coupons", {
  code: text("code").primaryKey(),
  label: text("label").notNull(),
  type: text("type").notNull().default("percent"),
  value: real("value").notNull(),
  minimumOrder: real("minimum_order").notNull().default(0),
  usageLimit: integer("usage_limit"),
  usageCount: integer("usage_count").notNull().default(0),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  startsAt: text("starts_at"),
  endsAt: text("ends_at"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const customers = sqliteTable("customers", {
  email: text("email").primaryKey(),
  name: text("name").notNull(),
  points: integer("points").notNull().default(0),
  banned: integer("banned", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  rating: integer("rating").notNull(),
  body: text("body").notNull(),
  media: text("media"),
  orderId: text("order_id"),
  email: text("email"),
  verified: integer("verified", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const returns = sqliteTable("returns", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  reference: text("reference").notNull().unique(),
  orderId: text("order_id").notNull(),
  customer: text("customer").notNull(),
  email: text("email").notNull(),
  product: text("product").notNull(),
  total: real("total").notNull(),
  reason: text("reason").notNull(),
  status: text("status").notNull().default("En attente de dépôt"),
  inspection: text("inspection").notNull().default("À contrôler"),
  refundStatus: text("refund_status").notNull().default("En attente"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
