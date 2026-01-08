import { TrendingUp, TrendingDown } from "lucide-react";

interface CryptoCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  icon: string;
  isWatchlisted?: boolean;
  onToggleWatchlist?: () => void;
}

export const CryptoCard = ({ 
  symbol, 
  name, 
  price, 
  change, 
  changePercent,
  icon,
  isWatchlisted,
  onToggleWatchlist
}: CryptoCardProps) => {
  const isPositive = change >= 0;
  
  return (
    <div className="brand-card p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-lg">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {symbol}
              </h3>
              <p className="text-sm text-muted-foreground">{name}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatchlist?.();
              }}
              className={`p-1.5 rounded-lg transition-colors ${
                isWatchlisted 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
              }`}
            >
              <svg 
                className="w-4 h-4" 
                fill={isWatchlisted ? "currentColor" : "none"} 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        <span className="text-xl font-bold text-foreground">
          ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium ${
          isPositive 
            ? 'bg-accent/10 text-accent' 
            : 'bg-destructive/10 text-destructive'
        }`}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>{isPositive ? '+' : ''}{changePercent.toFixed(2)}%</span>
        </div>
      </div>
    </div>
  );
};
