import { Zap } from "lucide-react";

export const QuickInvestButton = () => {
  return (
    <button className="btn-brand w-full flex items-center justify-center gap-2 py-4 text-lg">
      <Zap className="w-5 h-5" />
      Quick Invest
    </button>
  );
};
