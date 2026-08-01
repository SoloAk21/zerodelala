import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SavedSearch {
  id: string;
  keyword: string;
  subCity?: string;
  mainCategory?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  propertyId?: string | number;
  type: 'saved_search_match' | 'price_drop' | 'bump_success' | 'verification' | 'system';
  createdAt: string;
  isRead: boolean;
  matchedCriteria?: string;
}

interface NotificationContextType {
  notifications: AppNotification[];
  savedSearches: SavedSearch[];
  unreadCount: number;
  addNotification: (notif: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  addSavedSearch: (keyword: string, subCity?: string, mainCategory?: string) => void;
  removeSavedSearch: (id: string) => void;
  triggerMockNewListingAlert: (title: string, subCity: string, propertyId?: string | number) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const initialNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'New Matching Listing Posted!',
    message: 'A new 2-Bedroom Condominium in Bole Atlas (8.5M ETB) matches your saved alert "Bole Apartment".',
    propertyId: 'prop-1',
    type: 'saved_search_match',
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(), // 15 mins ago
    isRead: false,
    matchedCriteria: 'Bole Apartment',
  },
  {
    id: 'notif-2',
    title: 'Price Drop Alert!',
    message: 'Furnished Studio Apartment in Megenagna decreased to 28,000 ETB/mo (Saved Item).',
    propertyId: 'prop-2',
    type: 'price_drop',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(), // 2 hrs ago
    isRead: false,
  },
  {
    id: 'notif-3',
    title: 'Ad Bumped Successfully! 🔥',
    message: 'Your listing "Toyota Vitz 2019" is now featured at the top of Vehicles feed.',
    propertyId: 'prop-9',
    type: 'bump_success',
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    isRead: true,
  },
  {
    id: 'notif-4',
    title: 'Owner Verification Complete 🛡️',
    message: 'Your Telegram direct contact profile is officially verified for 0% commission listings.',
    type: 'verification',
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    isRead: true,
  },
];

const initialSavedSearches: SavedSearch[] = [
  { id: 'search-1', keyword: 'Bole Apartment', subCity: 'Bole', mainCategory: 'Property', createdAt: '2026-07-28' },
  { id: 'search-2', keyword: 'Summit Land', subCity: 'Summit', mainCategory: 'Land', createdAt: '2026-07-29' },
  { id: 'search-3', keyword: 'Toyota Vitz', subCity: 'CMC', mainCategory: 'Vehicles', createdAt: '2026-07-30' },
];

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem('zd_notifications');
      return saved ? JSON.parse(saved) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(() => {
    try {
      const saved = localStorage.getItem('zd_saved_searches');
      return saved ? JSON.parse(saved) : initialSavedSearches;
    } catch {
      return initialSavedSearches;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('zd_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.error(e);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem('zd_saved_searches', JSON.stringify(savedSearches));
    } catch (e) {
      console.error(e);
    }
  }, [savedSearches]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const addNotification = (notif: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const addSavedSearch = (keyword: string, subCity?: string, mainCategory?: string) => {
    if (!keyword.trim()) return;
    const newSearch: SavedSearch = {
      id: `search-${Date.now()}`,
      keyword: keyword.trim(),
      subCity,
      mainCategory,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setSavedSearches((prev) => [newSearch, ...prev]);
  };

  const removeSavedSearch = (id: string) => {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id));
  };

  const triggerMockNewListingAlert = (title: string, subCity: string, propertyId?: string | number) => {
    const matchingSearch = savedSearches.find(
      (s) =>
        title.toLowerCase().includes(s.keyword.toLowerCase()) ||
        subCity.toLowerCase().includes(s.keyword.toLowerCase())
    ) || savedSearches[0];

    const matchName = matchingSearch ? matchingSearch.keyword : 'Your Preferences';

    addNotification({
      title: 'New Saved Search Alert! 🔔',
      message: `A new item "${title}" in ${subCity} was just posted matching your saved alert "${matchName}".`,
      propertyId,
      type: 'saved_search_match',
      matchedCriteria: matchName,
    });
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        savedSearches,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        addSavedSearch,
        removeSavedSearch,
        triggerMockNewListingAlert,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
