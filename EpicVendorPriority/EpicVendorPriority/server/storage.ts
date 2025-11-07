import { type Carrier, type InsertCarrier } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getCarrier(id: string): Promise<Carrier | undefined>;
  getAllCarriers(): Promise<Carrier[]>;
  createCarrier(carrier: InsertCarrier): Promise<Carrier>;
  updateCarrier(id: string, carrier: Partial<InsertCarrier>): Promise<Carrier | undefined>;
  deleteCarrier(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private carriers: Map<string, Carrier>;

  constructor() {
    this.carriers = new Map();
  }

  async getCarrier(id: string): Promise<Carrier | undefined> {
    return this.carriers.get(id);
  }

  async getAllCarriers(): Promise<Carrier[]> {
    return Array.from(this.carriers.values());
  }

  async createCarrier(insertCarrier: InsertCarrier): Promise<Carrier> {
    const id = randomUUID();
    const carrier: Carrier = { ...insertCarrier, id };
    this.carriers.set(id, carrier);
    return carrier;
  }

  async updateCarrier(id: string, updates: Partial<InsertCarrier>): Promise<Carrier | undefined> {
    const carrier = this.carriers.get(id);
    if (!carrier) return undefined;
    
    const updated = { ...carrier, ...updates };
    this.carriers.set(id, updated);
    return updated;
  }

  async deleteCarrier(id: string): Promise<boolean> {
    return this.carriers.delete(id);
  }
}

export const storage = new MemStorage();
