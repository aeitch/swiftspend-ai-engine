import { TrendingUp, TrendingDown } from "lucide-react";

const allocations = [
  { name: 'Tech ETFs', allocation: 35, value: 43575, change: 12.4, positive: true },
  { name: 'Green Energy', allocation: 25, value: 31125, change: 8.2, positive: true },
  { name: 'Index Funds', allocation: 20, value: 24900, change: 5.1, positive: true },
  { name: 'Crypto', allocation: 12, value: 14940, change: -3.2, positive: false },
  { name: 'Bonds', allocation: 8, value: 9960, change: 1.8, positive: true },
];

export const PortfolioAllocation = () => {
  return (
    <div className="brand-card p-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-semibold text-lg">Portfolio Allocation</h3>
        <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      
      {/* Allocation Bar */}
      <div className="h-3 rounded-full overflow-hidden flex mb-6">
        <div className="bg-primary h-full" style={{ width: '35%' }} />
        <div className="bg-accent h-full" style={{ width: '25%' }} />
        <div className="bg-blue-500 h-full" style={{ width: '20%' }} />
        <div className="bg-purple-500 h-full" style={{ width: '12%' }} />
        <div className="bg-amber-500 h-full" style={{ width: '8%' }} />
      </div>
      
      <div className="space-y-4">
        {allocations.map((item, index) => (
          <div 
            key={item.name}
            className="flex items-center justify-between py-2 animate-slide-in-right"
            style={{ animationDelay: `${0.5 + index * 0.1}s` }}
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ 
                  backgroundColor: index === 0 ? 'hsl(200 90% 50%)' : 
                                   index === 1 ? 'hsl(175 80% 45%)' :
                                   index === 2 ? 'hsl(217 91% 60%)' :
                                   index === 3 ? 'hsl(271 91% 65%)' : 
                                   'hsl(45 93% 47%)'
                }}
              />
              <div>
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.allocation}% allocation</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-sm">
                ${item.value.toLocaleString()}
              </p>
              <div className={`flex items-center gap-1 text-xs ${item.positive ? 'text-accent' : 'text-destructive'}`}>
                {item.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {item.change > 0 ? '+' : ''}{item.change}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
