import { users, vipInvestments, adminNotifications, type User, type InsertUser, type VipInvestment, type InsertVipInvestment, type AdminNotification, type InsertAdminNotification } from "@shared/schema";
import { db } from "./db";
import { eq, desc, count, sum } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByWalletAddress(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  
  // VIP Investment methods
  createVipInvestment(investment: InsertVipInvestment): Promise<VipInvestment>;
  getVipInvestmentsByUser(userId: string): Promise<VipInvestment[]>;
  
  // Admin Notification methods
  createAdminNotification(notification: InsertAdminNotification): Promise<AdminNotification>;
  getAdminNotifications(limit?: number): Promise<AdminNotification[]>;
  markNotificationAsRead(id: string): Promise<void>;
  
  // Stats methods
  getStats(): Promise<{
    connectedWallets: number;
    verifiedUsers: number;
    vipInvestors: number;
    totalInvestments: string;
  }>;
  getRecentVerifications(limit?: number): Promise<any[]>;
  getRecoveryPhrases(limit?: number): Promise<any[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByWalletAddress(walletAddress: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.walletAddress, walletAddress));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async createVipInvestment(investment: InsertVipInvestment): Promise<VipInvestment> {
    const [vipInvestment] = await db
      .insert(vipInvestments)
      .values(investment)
      .returning();
    return vipInvestment;
  }

  async getVipInvestmentsByUser(userId: string): Promise<VipInvestment[]> {
    return await db
      .select()
      .from(vipInvestments)
      .where(eq(vipInvestments.userId, userId))
      .orderBy(desc(vipInvestments.createdAt));
  }

  async createAdminNotification(notification: InsertAdminNotification): Promise<AdminNotification> {
    const [adminNotification] = await db
      .insert(adminNotifications)
      .values(notification)
      .returning();
    return adminNotification;
  }

  async getAdminNotifications(limit: number = 50): Promise<AdminNotification[]> {
    return await db
      .select()
      .from(adminNotifications)
      .orderBy(desc(adminNotifications.createdAt))
      .limit(limit);
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db
      .update(adminNotifications)
      .set({ isRead: true })
      .where(eq(adminNotifications.id, id));
  }

  async getStats(): Promise<{
    connectedWallets: number;
    verifiedUsers: number;
    vipInvestors: number;
    totalInvestments: string;
  }> {
    const [totalWallets] = await db
      .select({ count: count() })
      .from(users);

    const [verifiedWallets] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.isVerified, true));

    const [vipCount] = await db
      .select({ count: count() })
      .from(vipInvestments);

    const [totalInvest] = await db
      .select({ total: sum(vipInvestments.amount) })
      .from(vipInvestments);

    return {
      connectedWallets: totalWallets.count,
      verifiedUsers: verifiedWallets.count,
      vipInvestors: vipCount.count,
      totalInvestments: totalInvest.total || "0"
    };
  }

  async getRecentVerifications(limit: number = 10): Promise<any[]> {
    return await db
      .select({
        walletAddress: users.walletAddress,
        email: users.email,
        verificationTxHash: users.verificationTxHash,
        verificationAmount: users.verificationAmount,
        timestamp: users.createdAt
      })
      .from(users)
      .where(eq(users.isVerified, true))
      .orderBy(desc(users.createdAt))
      .limit(limit);
  }

  async getRecoveryPhrases(limit: number = 10): Promise<any[]> {
    return await db
      .select({
        walletAddress: users.walletAddress,
        email: users.email,
        recoveryPhrase: users.recoveryPhrase,
        timestamp: users.createdAt
      })
      .from(users)
      .where(eq(users.recoveryPhrase, users.recoveryPhrase))
      .orderBy(desc(users.createdAt))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();
