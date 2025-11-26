import { type WatchlistStock, type InsertWatchlistStock } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllWatchlistStocks(): Promise<WatchlistStock[]>;
  getWatchlistStock(ticker: string): Promise<WatchlistStock | undefined>;
  addWatchlistStock(stock: InsertWatchlistStock): Promise<WatchlistStock>;
  removeWatchlistStock(ticker: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private watchlistStocks: Map<string, WatchlistStock>;

  constructor() {
    this.watchlistStocks = new Map();
  }

  async getAllWatchlistStocks(): Promise<WatchlistStock[]> {
    return Array.from(this.watchlistStocks.values());
  }

  async getWatchlistStock(ticker: string): Promise<WatchlistStock | undefined> {
    return this.watchlistStocks.get(ticker.toUpperCase());
  }

  async addWatchlistStock(insertStock: InsertWatchlistStock): Promise<WatchlistStock> {
    const ticker = insertStock.ticker.toUpperCase();
    const stock: WatchlistStock = {
      id: randomUUID(),
      ticker,
      addedAt: new Date(),
    };
    this.watchlistStocks.set(ticker, stock);
    return stock;
  }

  async removeWatchlistStock(ticker: string): Promise<void> {
    this.watchlistStocks.delete(ticker.toUpperCase());
  }
}

export const storage = new MemStorage();
