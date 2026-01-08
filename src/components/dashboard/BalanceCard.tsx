import { MoreHorizontal, TrendingUp } from "lucide-react";

interface BalanceCardProps {
  balance: number;
  percentChange: number;
}

export const BalanceCard = ({ balance, percentChange }: BalanceCardProps) => {
  const formattedBalance = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(balance);

  return (
    <div className="glass-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <span className="text-muted-foreground text-sm font-medium">Current Balance</span>
        <button className="p-2 rounded-lg hover:bg-secondary/50 transition-colors">
          <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
      
      <div className="flex items-end gap-4">
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
          {formattedBalance}
        </h2>
        <div className="flex items-center gap-1 pb-2">
          <TrendingUp className="w-4 h-4 text-accent" />
          <span className="text-accent text-sm font-semibold">+{percentChange}%</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-muted-foreground text-xs">Live • Updated just now</span>
      </div>
    </div>
  );
};
