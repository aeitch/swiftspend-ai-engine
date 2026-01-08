import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { BalanceCard } from "@/components/dashboard/BalanceCard";
import { SavingsRing } from "@/components/dashboard/SavingsRing";
import { AIStrategyCard } from "@/components/dashboard/AIStrategyCard";
import { MarketTrendsChart } from "@/components/dashboard/MarketTrendsChart";
import { PortfolioAllocation } from "@/components/dashboard/PortfolioAllocation";
import { QuickInvestButton } from "@/components/dashboard/QuickInvestButton";

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8 lg:pl-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <Header />
          
          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-8 space-y-6">
              {/* Top Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <BalanceCard balance={124500.25} percentChange={12.4} />
                <AIStrategyCard />
              </div>
              
              {/* Market Trends Chart */}
              <MarketTrendsChart />
            </div>
            
            {/* Right Column */}
            <div className="lg:col-span-4 space-y-6">
              <SavingsRing current={75} goal={100} />
              <PortfolioAllocation />
              <QuickInvestButton />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
