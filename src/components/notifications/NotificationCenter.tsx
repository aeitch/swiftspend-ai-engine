import { useState } from "react";
import { Bell, X, TrendingUp, TrendingDown, Brain, CheckCircle2, AlertTriangle, Clock } from "lucide-react";

export interface Notification {
  id: string;
  type: 'market_alert' | 'investment' | 'ai_strategy' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon?: 'up' | 'down' | 'ai' | 'success' | 'warning';
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'market_alert',
    title: 'Tech ETFs Surge',
    message: 'Tech sector up 3.2% today. Your portfolio gained $1,420.',
    timestamp: new Date(Date.now() - 5 * 60000),
    read: false,
    icon: 'up'
  },
  {
    id: '2',
    type: 'investment',
    title: 'Auto-Investment Complete',
    message: '$25.00 invested in Green Energy Fund.',
    timestamp: new Date(Date.now() - 30 * 60000),
    read: false,
    icon: 'success'
  },
  {
    id: '3',
    type: 'ai_strategy',
    title: 'Strategy Adjusted',
    message: 'AI rebalanced your portfolio for optimal growth.',
    timestamp: new Date(Date.now() - 2 * 3600000),
    read: true,
    icon: 'ai'
  },
  {
    id: '4',
    type: 'market_alert',
    title: 'Crypto Volatility Alert',
    message: 'Bitcoin dropped 2.1%. Holding position as per strategy.',
    timestamp: new Date(Date.now() - 4 * 3600000),
    read: true,
    icon: 'warning'
  },
  {
    id: '5',
    type: 'investment',
    title: 'Dividend Received',
    message: '$42.50 dividend from Index Funds credited.',
    timestamp: new Date(Date.now() - 24 * 3600000),
    read: true,
    icon: 'success'
  },
];

const getIcon = (icon?: string) => {
  switch (icon) {
    case 'up': return <TrendingUp className="w-4 h-4 text-accent" />;
    case 'down': return <TrendingDown className="w-4 h-4 text-destructive" />;
    case 'ai': return <Brain className="w-4 h-4 text-primary" />;
    case 'success': return <CheckCircle2 className="w-4 h-4 text-accent" />;
    case 'warning': return <AlertTriangle className="w-4 h-4 text-amber-500" />;
    default: return <Bell className="w-4 h-4 text-muted-foreground" />;
  }
};

const getTimeAgo = (date: Date) => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenter = ({ isOpen, onClose }: NotificationCenterProps) => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed right-4 top-16 md:right-8 md:top-20 z-50 w-[calc(100vw-2rem)] max-w-md animate-scale-in">
        <div className="brand-card border border-border overflow-hidden bg-card">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <h3 className="font-display font-semibold text-lg">Notifications</h3>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                  {unreadCount} new
                </span>
              )}
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          
          {/* Actions */}
          {notifications.length > 0 && (
            <div className="flex items-center justify-between px-4 py-2 border-b border-border/50 bg-secondary/30">
              <button 
                onClick={markAllAsRead}
                className="text-xs text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Mark all as read
              </button>
              <button 
                onClick={clearAll}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Clear all
              </button>
            </div>
          )}
          
          {/* Notifications List */}
          <div className="max-h-[60vh] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No notifications yet</p>
              </div>
            ) : (
              <ul>
                {notifications.map((notification, index) => (
                  <li 
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                    className={`
                      flex items-start gap-3 p-4 border-b border-border/30 cursor-pointer
                      transition-colors hover:bg-secondary/30
                      ${!notification.read ? 'bg-primary/5' : ''}
                      animate-fade-in
                    `}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Icon */}
                    <div className={`
                      p-2 rounded-xl shrink-0
                      ${notification.icon === 'up' || notification.icon === 'success' ? 'bg-accent/10' : ''}
                      ${notification.icon === 'down' || notification.icon === 'warning' ? 'bg-amber-500/10' : ''}
                      ${notification.icon === 'ai' ? 'bg-primary/10' : ''}
                    `}>
                      {getIcon(notification.icon)}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-sm truncate">{notification.title}</p>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        )}
                      </div>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-muted-foreground/60">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs">{getTimeAgo(notification.timestamp)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
