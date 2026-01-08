import { useState } from "react";
import { 
  LayoutDashboard, 
  Search, 
  Bell, 
  BarChart3, 
  CreditCard, 
  Settings,
  ChevronLeft,
  Menu
} from "lucide-react";
import logo from "@/assets/swiftspend-logo.png";

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Search, label: 'Search', active: false },
  { icon: Bell, label: 'Notifications', active: false },
  { icon: BarChart3, label: 'Market', active: false },
  { icon: CreditCard, label: 'Payment', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <img src={logo} alt="SwiftSpend AI" className="h-10 w-auto" />
          <button 
            onClick={onToggle}
            className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors lg:hidden"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-4 py-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${item.active 
                      ? 'sidebar-item-active text-sidebar-primary font-medium' 
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Footer Disclaimer */}
        <div className="p-4 mx-4 mb-4 rounded-xl bg-sidebar-accent/50 border border-sidebar-border">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-semibold text-primary">Disclaimer:</span> For informational purposes only. Not financial advice.
          </p>
        </div>
      </aside>
      
      {/* Mobile Menu Button */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-30 p-3 rounded-xl bg-secondary border border-border lg:hidden"
      >
        <Menu className="w-5 h-5" />
      </button>
    </>
  );
};
