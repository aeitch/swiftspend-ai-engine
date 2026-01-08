import { useState, useEffect, useCallback } from "react";
import type { Notification } from "@/components/notifications/NotificationCenter";

const generateRandomNotification = (): Notification => {
  const types = [
    {
      type: 'market_alert' as const,
      titles: ['Market Update', 'Sector Rally', 'Price Alert'],
      messages: [
        'S&P 500 up 1.2% in early trading.',
        'Your watchlist stock reached target price.',
        'Unusual volume detected in Tech sector.',
      ],
      icons: ['up', 'up', 'warning'] as const,
    },
    {
      type: 'investment' as const,
      titles: ['Investment Made', 'Dividend Alert', 'Round-Up Invested'],
      messages: [
        'Auto-invested $15.00 in your portfolio.',
        'Quarterly dividend of $28.50 received.',
        '$12.00 from round-ups invested today.',
      ],
      icons: ['success', 'success', 'success'] as const,
    },
    {
      type: 'ai_strategy' as const,
      titles: ['AI Insight', 'Strategy Update', 'Rebalance Complete'],
      messages: [
        'AI detected opportunity in Green Energy.',
        'Portfolio optimized for current market.',
        'Holdings rebalanced to target allocation.',
      ],
      icons: ['ai', 'ai', 'ai'] as const,
    },
  ];

  const category = types[Math.floor(Math.random() * types.length)];
  const index = Math.floor(Math.random() * category.titles.length);

  return {
    id: `${Date.now()}-${Math.random()}`,
    type: category.type,
    title: category.titles[index],
    message: category.messages[index],
    timestamp: new Date(),
    read: false,
    icon: category.icons[index],
  };
};

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addNotification = useCallback((notification: Notification) => {
    setNotifications(prev => [notification, ...prev].slice(0, 20));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every interval
        addNotification(generateRandomNotification());
      }
    }, 30000); // Check every 30 seconds

    // Add initial notification after 5 seconds
    const timeout = setTimeout(() => {
      addNotification(generateRandomNotification());
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [addNotification]);

  return {
    notifications,
    setNotifications,
    isOpen,
    setIsOpen,
    unreadCount,
    addNotification,
  };
};
