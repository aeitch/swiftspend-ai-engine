import { TrendingUp, TrendingDown, Eye } from "lucide-react";

interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  type: 'stock' | 'crypto';
}

interface WatchlistProps {
  items: WatchlistItem[];
  onRemove: (symbol: string) => void;
  onSelect: (symbol: string) => void;
}

export const Watchlist = ({ items, onRemove, onSelect }: WatchlistProps) => {
  if (items.length === 0) {
    return (
      <div className="brand-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Your Watchlist</h3>
        </div>
        <div className="text-center py-8">
          <div className="w-12 h-12 rounded-full bg-secondary mx-auto mb-3 flex items-center justify-center">
            <Eye className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm">No items in your watchlist yet.</p>
          <p className="text-muted-foreground text-sm">Click the star icon on any asset to add it.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="brand-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Your Watchlist</h3>
        </div>
        <span className="text-sm text-muted-foreground">{items.length} items</span>
      </div>
      
      <div className="space-y-2">
        {items.map((item) => {
          const isPositive = item.change >= 0;
          return (
            <div 
              key={item.symbol}
              onClick={() => onSelect(item.symbol)}
              className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                  item.type === 'crypto' 
                    ? 'bg-gradient-to-br from-primary/20 to-accent/20 text-primary' 
                    : 'bg-primary/10 text-primary'
                }`}>
                  {item.symbol.slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors">{item.symbol}</p>
                  <p className="text-xs text-muted-foreground">{item.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <div className={`flex items-center justify-end gap-1 text-xs font-medium ${
                    isPositive ? 'text-accent' : 'text-destructive'
                  }`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span>{isPositive ? '+' : ''}{item.changePercent.toFixed(2)}%</span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item.symbol);
                  }}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
