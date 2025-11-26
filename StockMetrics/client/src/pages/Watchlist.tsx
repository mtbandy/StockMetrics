import { useQuery, useMutation } from "@tanstack/react-query";
import AddStockInput from "@/components/AddStockInput";
import StockTable, { Stock } from "@/components/StockTable";
import ThemeToggle from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Watchlist() {
  const { toast } = useToast();

  const { data: stocks = [], isLoading } = useQuery<Stock[]>({
    queryKey: ["/api/stocks"],
  });

  const addStockMutation = useMutation({
    mutationFn: async (ticker: string) => {
      const res = await apiRequest("POST", "/api/stocks", { ticker });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
      toast({
        title: "Stock added",
        description: "Stock has been added to your watchlist.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to add stock",
        description: error.message || "Unable to add stock to watchlist",
        variant: "destructive",
      });
    },
  });

  const deleteStockMutation = useMutation({
    mutationFn: async (ticker: string) => {
      await apiRequest("DELETE", `/api/stocks/${ticker}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
      toast({
        title: "Stock removed",
        description: "Stock has been removed from your watchlist.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to remove stock",
        description: error.message || "Unable to remove stock from watchlist",
        variant: "destructive",
      });
    },
  });

  const handleAddStock = (ticker: string) => {
    addStockMutation.mutate(ticker);
  };

  const handleDeleteStock = (ticker: string) => {
    deleteStockMutation.mutate(ticker);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <header className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold" data-testid="text-app-title">
              Stock Watchlist
            </h1>
            <Badge variant="secondary" data-testid="text-stock-count">
              {stocks.length} {stocks.length === 1 ? 'stock' : 'stocks'}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <AddStockInput 
              onAddStock={handleAddStock} 
              isLoading={addStockMutation.isPending}
            />
            <ThemeToggle />
          </div>
        </header>

        <main>
          <StockTable 
            stocks={stocks} 
            onDeleteStock={handleDeleteStock} 
            isLoading={isLoading || addStockMutation.isPending || deleteStockMutation.isPending}
          />
        </main>
      </div>
    </div>
  );
}
