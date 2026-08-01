import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SavedPropertiesContextType {
  savedIds: string[];
  toggleSave: (id: string | number) => void;
  isSaved: (id: string | number) => boolean;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextType | undefined>(undefined);

export const SavedPropertiesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('zd_saved_ids');
      return stored ? JSON.parse(stored) : ['prop-1', 'prop-3'];
    } catch {
      return ['prop-1', 'prop-3'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('zd_saved_ids', JSON.stringify(savedIds));
    } catch (err) {
      console.error('Failed to save saved_ids to localStorage', err);
    }
  }, [savedIds]);

  const toggleSave = (id: string | number) => {
    const idStr = String(id);
    setSavedIds((prev) =>
      prev.includes(idStr) ? prev.filter((i) => i !== idStr) : [...prev, idStr]
    );

    // Telegram Haptic feedback if available
    window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('light');
  };

  const isSaved = (id: string | number) => {
    return savedIds.includes(String(id));
  };

  return (
    <SavedPropertiesContext.Provider value={{ savedIds, toggleSave, isSaved }}>
      {children}
    </SavedPropertiesContext.Provider>
  );
};

export const useSavedProperties = (): SavedPropertiesContextType => {
  const context = useContext(SavedPropertiesContext);
  if (!context) {
    throw new Error('useSavedProperties must be used within a SavedPropertiesProvider');
  }
  return context;
};
