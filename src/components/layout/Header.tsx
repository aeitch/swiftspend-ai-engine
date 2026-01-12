import { Search, Bell, Download } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface HeaderProps {
  notificationCount?: number;
  onNotificationClick?: () => void;
}

export const Header = ({ notificationCount = 0, onNotificationClick }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between gap-4 mb-8 pt-4 lg:pt-0">
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Welcome back, let's grow your wealth</p>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary border border-border w-64">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
          />
        </div>
        
        {/* Download Button */}
        <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors">
          <Download className="w-4 h-4" />
          Download
        </button>

        {/* Theme Toggle */}
        <ThemeToggle />
        
        {/* Notifications */}
        <button 
          onClick={onNotificationClick}
          className="relative p-2.5 rounded-xl bg-secondary border border-border hover:bg-secondary/80 transition-colors"
        >
          <Bell className="w-5 h-5" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-accent text-accent-foreground text-xs font-bold rounded-full px-1">
              {notificationCount > 9 ? '9+' : notificationCount}
            </span>
          )}
        </button>
        
        {/* Avatar */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-semibold text-primary-foreground">
          JD
        </div>
      </div>
    </header>
  );
};
