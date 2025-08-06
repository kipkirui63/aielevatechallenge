// server/storage.ts or shared/storage.ts
import { db } from "../db"; // adjust path as needed
import {
  users,
  registrations,
  type InsertUser,
  type User,
  type InsertRegistration,
  type Registration,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistration(id: number): Promise<Registration | undefined>;
  getRegistrationById(id: number): Promise<Registration | undefined>;
  getRegistrationByEmail(email: string): Promise<Registration | undefined>;
  getAllRegistrations(): Promise<Registration[]>;
  updateRegistrationToVip(id: number): Promise<Registration | undefined>;
}

export class DbStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const [created] = await db.insert(users).values(user).returning();
    return created;
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const [created] = await db.insert(registrations).values({
      ...insertRegistration,
      phone: insertRegistration.phone || null,
      countryCode: insertRegistration.countryCode || "+1",
      isVip: insertRegistration.isVip ?? false,
      stripePaymentId: null,
      registeredAt: new Date(),
    }).returning();
    return created;
  }

  async getRegistration(id: number): Promise<Registration | undefined> {
    const result = await db.select().from(registrations).where(eq(registrations.id, id));
    return result[0];
  }

  async getRegistrationById(id: number): Promise<Registration | undefined> {
    return this.getRegistration(id);
  }

  async getRegistrationByEmail(email: string): Promise<Registration | undefined> {
    const result = await db.select().from(registrations).where(eq(registrations.email, email));
    return result[0];
  }

  async getAllRegistrations(): Promise<Registration[]> {
    return await db.select().from(registrations);
  }

  async updateRegistrationToVip(id: number): Promise<Registration | undefined> {
    const [updated] = await db
      .update(registrations)
      .set({ isVip: true })
      .where(eq(registrations.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DbStorage();
