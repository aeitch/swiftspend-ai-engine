import { Brain, ChevronRight, Sparkles } from "lucide-react";

export const AIStrategyCard = () => {
  return (
    <div className="brand-card p-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-lg">AI Strategy</h3>
        </div>
        <Sparkles className="w-5 h-5 text-primary animate-pulse-glow" />
      </div>
      
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        AI Strategy analyzes market patterns and your spending habits to optimize micro-investments for maximum growth potential.
      </p>
      
      <div className="space-y-3 mb-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Risk Level</span>
          <span className="font-medium text-accent">Moderate</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Strategy Type</span>
          <span className="font-medium text-primary">Growth-Focused</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Auto-Invest</span>
          <span className="font-medium text-accent">Enabled</span>
        </div>
      </div>
      
      <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium group">
        Learn more
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};
