import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', portfolio: 45, market: 30 },
  { month: 'Feb', portfolio: 52, market: 45 },
  { month: 'Mar', portfolio: 78, market: 55 },
  { month: 'Apr', portfolio: 95, market: 80 },
  { month: 'May', portfolio: 110, market: 95 },
  { month: 'Jun', portfolio: 105, market: 85 },
  { month: 'Jul', portfolio: 135, market: 95 },
  { month: 'Aug', portfolio: 165, market: 110 },
  { month: 'Sep', portfolio: 190, market: 125 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-primary/30">
        <p className="text-xs text-muted-foreground mb-1">{label} 2024</p>
        <p className="text-lg font-display font-bold text-gradient">
          ${(payload[0].value * 1000).toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export const MarketTrendsChart = () => {
  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-semibold text-lg">Market Trends</h3>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
            All
          </button>
          <button className="px-3 py-1.5 rounded-lg text-muted-foreground hover:bg-secondary/50 text-sm font-medium transition-colors">
            Month
          </button>
        </div>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(156 72% 50%)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(156 72% 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="marketGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(174 72% 56%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(174 72% 56%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215 20% 55%)', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215 20% 55%)', fontSize: 12 }}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="market"
              stroke="hsl(174 72% 56%)"
              strokeWidth={2}
              fill="url(#marketGradient)"
              className="chart-glow"
            />
            <Area
              type="monotone"
              dataKey="portfolio"
              stroke="hsl(156 72% 50%)"
              strokeWidth={3}
              fill="url(#portfolioGradient)"
              className="chart-glow"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-sm text-muted-foreground">Your Portfolio</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">Market Average</span>
        </div>
      </div>
    </div>
  );
};
