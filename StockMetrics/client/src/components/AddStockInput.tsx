import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

interface AddStockInputProps {
  onAddStock: (ticker: string) => void;
  isLoading?: boolean;
}

export default function AddStockInput({ onAddStock, isLoading = false }: AddStockInputProps) {
  const [ticker, setTicker] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTicker = ticker.trim().toUpperCase();
    if (trimmedTicker) {
      onAddStock(trimmedTicker);
      setTicker("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        data-testid="input-ticker"
        type="text"
        placeholder="Enter ticker symbol (e.g., AAPL)"
        value={ticker}
        onChange={(e) => setTicker(e.target.value.toUpperCase())}
        className="w-64"
        disabled={isLoading}
      />
      <Button 
        data-testid="button-add-stock" 
        type="submit" 
        disabled={!ticker.trim() || isLoading}
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Stock
      </Button>
    </form>
  );
}
