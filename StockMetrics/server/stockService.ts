import yahooFinance from 'yahoo-finance2';
import { StockData } from '@shared/schema';

interface YahooQuote {
  symbol: string;
  shortName?: string;
  longName?: string;
  regularMarketPrice?: number;
  regularMarketChange?: number;
  regularMarketChangePercent?: number;
  trailingPE?: number;
  forwardPE?: number;
}

interface YahooHistoricalResult {
  date: Date;
  close: number;
}

export class StockService {
  async getStockData(ticker: string): Promise<StockData> {
    try {
      const quote = await yahooFinance.quote(ticker) as YahooQuote;
      
      if (!quote || !quote.regularMarketPrice) {
        throw new Error(`Unable to fetch data for ticker: ${ticker}`);
      }

      // Fetch all historical data at once for better reliability
      const now = new Date();
      const oneYearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      
      const historicalData = await this.getHistoricalData(ticker, oneYearAgo, now);
      
      const currentPrice = quote.regularMarketPrice;
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const yearStart = new Date(now.getFullYear(), 0, 1);
      const oneYearAgoDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);

      return {
        ticker: quote.symbol,
        name: quote.longName || quote.shortName || ticker,
        currentPrice,
        dailyChange: quote.regularMarketChange || 0,
        dailyChangePercent: quote.regularMarketChangePercent || 0,
        weeklyChangePercent: this.calculateChangePercent(
          this.findClosestPrice(historicalData, oneWeekAgo),
          currentPrice
        ),
        monthlyChangePercent: this.calculateChangePercent(
          this.findClosestPrice(historicalData, oneMonthAgo),
          currentPrice
        ),
        ytdChangePercent: this.calculateChangePercent(
          this.findClosestPrice(historicalData, yearStart),
          currentPrice
        ),
        yearChangePercent: this.calculateChangePercent(
          this.findClosestPrice(historicalData, oneYearAgoDate),
          currentPrice
        ),
        trailingPE: quote.trailingPE || null,
        forwardPE: quote.forwardPE || null,
      };
    } catch (error) {
      console.error(`Error fetching stock data for ${ticker}:`, error);
      throw new Error(`Unable to fetch data for ticker: ${ticker}`);
    }
  }

  private async getHistoricalData(
    ticker: string,
    startDate: Date,
    endDate: Date
  ): Promise<YahooHistoricalResult[]> {
    try {
      const queryOptions = {
        period1: startDate,
        period2: endDate,
        interval: '1d' as const,
      };
      
      const result = await yahooFinance.historical(ticker, queryOptions) as YahooHistoricalResult[];
      return result || [];
    } catch (error) {
      console.error(`Error fetching historical data for ${ticker}:`, error);
      return [];
    }
  }

  private findClosestPrice(
    historicalData: YahooHistoricalResult[],
    targetDate: Date
  ): number | null {
    if (historicalData.length === 0) {
      return null;
    }

    // Find the closest trading day to the target date
    let closest = historicalData[0];
    let minDiff = Math.abs(new Date(historicalData[0].date).getTime() - targetDate.getTime());

    for (const data of historicalData) {
      const diff = Math.abs(new Date(data.date).getTime() - targetDate.getTime());
      if (diff < minDiff) {
        minDiff = diff;
        closest = data;
      }
    }

    return closest.close;
  }

  private calculateChangePercent(oldPrice: number | null, currentPrice: number): number {
    if (oldPrice === null || oldPrice === 0) {
      return 0;
    }
    return ((currentPrice - oldPrice) / oldPrice) * 100;
  }
}

export const stockService = new StockService();
