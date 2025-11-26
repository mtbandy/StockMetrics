import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, TrendingUp, TrendingDown, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface Stock {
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

interface StockTableProps {
  stocks: Stock[];
  onDeleteStock: (ticker: string) => void;
  isLoading?: boolean;
}

type SortKey = keyof Stock;
type SortDirection = 'asc' | 'desc' | null;

export default function StockTable({ stocks, onDeleteStock, isLoading = false }: StockTableProps) {
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortKey(null);
        setSortDirection(null);
      } else {
        setSortDirection('asc');
      }
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedStocks = [...stocks].sort((a, b) => {
    if (!sortKey || !sortDirection) return 0;
    
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;
    
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortDirection === 'asc' 
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    }
    
    return 0;
  });

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatPercent = (percent: number) => {
    const sign = percent >= 0 ? '+' : '';
    return `${sign}${percent.toFixed(2)}%`;
  };
  const formatPE = (pe: number | null) => pe !== null ? pe.toFixed(2) : 'N/A';

  const ChangeCell = ({ value, percent }: { value: number; percent: number }) => {
    const isPositive = percent >= 0;
    const isNeutral = percent === 0;
    
    return (
      <div className={`text-right font-mono ${isNeutral ? 'text-muted-foreground' : isPositive ? 'text-positive' : 'text-negative'}`}>
        <div className="flex items-center justify-end gap-1">
          {!isNeutral && (isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />)}
          <span>{formatPercent(percent)}</span>
        </div>
        <div className="text-xs text-muted-foreground">{formatPrice(value)}</div>
      </div>
    );
  };

  const PercentCell = ({ percent }: { percent: number }) => {
    const isPositive = percent >= 0;
    const isNeutral = percent === 0;
    
    return (
      <div className={`text-right font-mono ${isNeutral ? 'text-muted-foreground' : isPositive ? 'text-positive' : 'text-negative'}`}>
        <div className="flex items-center justify-end gap-1">
          {!isNeutral && (isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />)}
          <span>{formatPercent(percent)}</span>
        </div>
      </div>
    );
  };

  const SortButton = ({ column, label }: { column: SortKey; label: string }) => (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => handleSort(column)}
      className="h-auto p-0 hover:bg-transparent font-medium text-xs uppercase tracking-wide"
      data-testid={`sort-${column}`}
    >
      {label}
      {sortKey === column ? (
        sortDirection === 'asc' ? (
          <ArrowUp className="ml-1 h-3 w-3" />
        ) : (
          <ArrowDown className="ml-1 h-3 w-3" />
        )
      ) : (
        <ArrowUpDown className="ml-1 h-3 w-3 opacity-50" />
      )}
    </Button>
  );

  if (stocks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="empty-state">
        <TrendingUp className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Your watchlist is empty</h3>
        <p className="text-muted-foreground">Add your first stock to start tracking</p>
      </div>
    );
  }

  return (
    <div className="border rounded-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-card border-b">
            <tr>
              <th className="px-4 py-3 text-left">
                <SortButton column="ticker" label="Ticker" />
              </th>
              <th className="px-4 py-3 text-left">
                <SortButton column="name" label="Company" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="currentPrice" label="Price" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="dailyChangePercent" label="Daily" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="weeklyChangePercent" label="Weekly" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="monthlyChangePercent" label="Monthly" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="ytdChangePercent" label="YTD" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="yearChangePercent" label="1 Year" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="trailingPE" label="P/E (T)" />
              </th>
              <th className="px-4 py-3 text-right">
                <SortButton column="forwardPE" label="P/E (F)" />
              </th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sortedStocks.map((stock, index) => (
              <tr 
                key={stock.ticker} 
                className="border-b last:border-0 hover-elevate"
                data-testid={`stock-row-${stock.ticker}`}
              >
                <td className="px-4 py-3">
                  <span className="font-semibold" data-testid={`text-ticker-${stock.ticker}`}>
                    {stock.ticker}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-muted-foreground" data-testid={`text-name-${stock.ticker}`}>
                    {stock.name}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono" data-testid={`text-price-${stock.ticker}`}>
                  {formatPrice(stock.currentPrice)}
                </td>
                <td className="px-4 py-3" data-testid={`text-daily-${stock.ticker}`}>
                  <ChangeCell value={stock.dailyChange} percent={stock.dailyChangePercent} />
                </td>
                <td className="px-4 py-3" data-testid={`text-weekly-${stock.ticker}`}>
                  <PercentCell percent={stock.weeklyChangePercent} />
                </td>
                <td className="px-4 py-3" data-testid={`text-monthly-${stock.ticker}`}>
                  <PercentCell percent={stock.monthlyChangePercent} />
                </td>
                <td className="px-4 py-3" data-testid={`text-ytd-${stock.ticker}`}>
                  <PercentCell percent={stock.ytdChangePercent} />
                </td>
                <td className="px-4 py-3" data-testid={`text-year-${stock.ticker}`}>
                  <PercentCell percent={stock.yearChangePercent} />
                </td>
                <td className="px-4 py-3 text-right font-mono text-muted-foreground" data-testid={`text-pe-trailing-${stock.ticker}`}>
                  {formatPE(stock.trailingPE)}
                </td>
                <td className="px-4 py-3 text-right font-mono text-muted-foreground" data-testid={`text-pe-forward-${stock.ticker}`}>
                  {formatPE(stock.forwardPE)}
                </td>
                <td className="px-4 py-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteStock(stock.ticker)}
                    data-testid={`button-delete-${stock.ticker}`}
                    disabled={isLoading}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
