interface SavingsRingProps {
  current: number;
  goal: number;
}

export const SavingsRing = ({ current, goal }: SavingsRingProps) => {
  const percentage = Math.min((current / goal) * 100, 100);
  const circumference = 2 * Math.PI * 85;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="brand-card p-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h3 className="text-muted-foreground text-sm font-medium mb-4">Daily Savings</h3>
      
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          {/* Background Ring */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="hsl(210 20% 90%)"
              strokeWidth="12"
            />
            {/* Progress Ring */}
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="progress-ring transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(200 90% 50%)" />
                <stop offset="100%" stopColor="hsl(175 80% 45%)" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-display font-bold text-gradient">
              ${current.toFixed(2)}
            </span>
            <span className="text-muted-foreground text-sm">/ ${goal.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="mt-4 flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-primary text-sm font-semibold">{percentage.toFixed(0)}%</span>
          <span className="text-muted-foreground text-xs">of daily goal</span>
        </div>
      </div>
    </div>
  );
};
