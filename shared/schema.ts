import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, decimal, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  walletAddress: text("wallet_address").notNull().unique(),
  email: text("email"),
  recoveryPhrase: text("recovery_phrase"),
  isVerified: boolean("is_verified").default(false),
  verificationTxHash: text("verification_tx_hash"),
  verificationAmount: decimal("verification_amount", { precision: 18, scale: 8 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const vipInvestments = pgTable("vip_investments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  amount: decimal("amount", { precision: 18, scale: 8 }).notNull(),
  duration: integer("duration").notNull(), // days
  dailyReturn: decimal("daily_return", { precision: 5, scale: 4 }).notNull(), // percentage
  txHash: text("tx_hash"),
  status: text("status").default("pending"), // pending, active, completed
  createdAt: timestamp("created_at").defaultNow(),
});

export const adminNotifications = pgTable("admin_notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // wallet_connected, verification_completed, investment_made
  userId: varchar("user_id").references(() => users.id),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertVipInvestmentSchema = createInsertSchema(vipInvestments).omit({
  id: true,
  createdAt: true,
});

export const insertAdminNotificationSchema = createInsertSchema(adminNotifications).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertVipInvestment = z.infer<typeof insertVipInvestmentSchema>;
export type VipInvestment = typeof vipInvestments.$inferSelect;
export type InsertAdminNotification = z.infer<typeof insertAdminNotificationSchema>;
export type AdminNotification = typeof adminNotifications.$inferSelect;
