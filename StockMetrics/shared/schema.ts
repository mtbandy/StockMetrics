import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const watchlistStocks = pgTable("watchlist_stocks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticker: text("ticker").notNull().unique(),
  addedAt: timestamp("added_at").defaultNow().notNull(),
});

export const insertWatchlistStockSchema = createInsertSchema(watchlistStocks).pick({
  ticker: true,
});

export type InsertWatchlistStock = z.infer<typeof insertWatchlistStockSchema>;
export type WatchlistStock = typeof watchlistStocks.$inferSelect;

export interface StockData {
  ticker: string;
  name: string;
  currentPrice: number;
  dailyChange: number;
  dailyChangePercent: number;
  weeklyChangePercent: number;
  monthlyChangePercent: number;
  ytdChangePercent: number;
  yearChangePercent: number;
  trailingPE: number | null;
  forwardPE: number | null;
}
