import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { stockService } from "./stockService";
import { insertWatchlistStockSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all watchlist stocks with their current data
  app.get("/api/stocks", async (req, res) => {
    try {
      const watchlistStocks = await storage.getAllWatchlistStocks();
      
      // Fetch current data for all stocks in parallel with individual error handling
      const stockDataPromises = watchlistStocks.map(async stock => {
        try {
          return await stockService.getStockData(stock.ticker);
        } catch (error) {
          console.error(`Failed to fetch data for ${stock.ticker}:`, error);
          return null;
        }
      });
      
      const stocksData = (await Promise.all(stockDataPromises)).filter((data): data is NonNullable<typeof data> => data !== null);
      
      res.json(stocksData);
    } catch (error) {
      console.error("Error fetching stocks:", error);
      res.status(500).json({ error: "Failed to fetch stocks" });
    }
  });

  // Add a stock to watchlist
  app.post("/api/stocks", async (req, res) => {
    try {
      const validatedData = insertWatchlistStockSchema.strict().parse(req.body);
      const ticker = validatedData.ticker.toUpperCase();
      
      // Validate ticker format
      if (!/^[A-Z]{1,5}$/.test(ticker)) {
        return res.status(400).json({ error: "Invalid ticker format" });
      }
      
      // Check if stock already exists
      const existing = await storage.getWatchlistStock(ticker);
      if (existing) {
        return res.status(409).json({ error: "Stock already in watchlist" });
      }
      
      // Verify the stock exists by fetching its data
      const stockData = await stockService.getStockData(ticker);
      
      // Add to watchlist
      await storage.addWatchlistStock({ ticker });
      
      res.status(201).json(stockData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      console.error("Error adding stock:", error);
      res.status(400).json({ error: error instanceof Error ? error.message : "Failed to add stock" });
    }
  });

  // Remove a stock from watchlist
  app.delete("/api/stocks/:ticker", async (req, res) => {
    try {
      const ticker = req.params.ticker.toUpperCase();
      
      // Validate ticker format
      if (!/^[A-Z]{1,5}$/.test(ticker)) {
        return res.status(400).json({ error: "Invalid ticker format" });
      }
      
      const existing = await storage.getWatchlistStock(ticker);
      if (!existing) {
        return res.status(404).json({ error: "Stock not found in watchlist" });
      }
      
      await storage.removeWatchlistStock(ticker);
      
      res.status(204).send();
    } catch (error) {
      console.error("Error removing stock:", error);
      res.status(500).json({ error: "Failed to remove stock" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
