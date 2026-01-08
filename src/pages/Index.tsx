import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { BalanceCard } from "@/components/dashboard/BalanceCard";
import { SavingsRing } from "@/components/dashboard/SavingsRing";
import { AIStrategyCard } from "@/components/dashboard/AIStrategyCard";
import { MarketTrendsChart } from "@/components/dashboard/MarketTrendsChart";
import { PortfolioAllocation } from "@/components/dashboard/PortfolioAllocation";
import { QuickInvestButton } from "@/components/dashboard/QuickInvestButton";
import { NotificationCenter } from "@/components/notifications/NotificationCenter";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { useNotifications } from "@/hooks/useNotifications";
import { useOnboarding } from "@/hooks/useOnboarding";

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isOpen: notificationsOpen, setIsOpen: setNotificationsOpen, unreadCount } = useNotifications();
  const { showOnboarding, isLoading, completeOnboarding } = useOnboarding();

  // Show loading state briefly
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show onboarding if not completed
  if (showOnboarding) {
    return <OnboardingFlow onComplete={completeOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8 lg:pl-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <Header 
            notificationCount={unreadCount} 
            onNotificationClick={() => setNotificationsOpen(!notificationsOpen)} 
          />
          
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

      {/* Notification Center */}
      <NotificationCenter 
        isOpen={notificationsOpen} 
        onClose={() => setNotificationsOpen(false)} 
      />
    </div>
  );
};

export default Index;
