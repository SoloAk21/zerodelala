import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { Compass, MapPin, Plus, Bookmark, User } from 'lucide-react';

export default function NavigationBar() {
  const location = useLocation();
  const { t } = useLanguage();
  const { savedIds } = useSavedProperties();

  const navItems = [
    { path: '/', label: t('navHome'), icon: Compass },
    { path: '/map', label: t('navMap'), icon: MapPin },
    { path: '/post-ad', label: t('navPost'), icon: Plus, isHighlight: true },
    { path: '/saved', label: t('navSaved'), icon: Bookmark, badge: savedIds.length },
    { path: '/profile', label: t('navProfile'), icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 py-1.5 px-3 z-40 shadow-lg transition-colors">
      <div className="max-w-md mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.isHighlight) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center group -mt-4"
              >
                <div className="w-12 h-12 rounded-full bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-800/20 transition-transform active:scale-95">
                  <Icon className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="text-[10px] font-bold text-blue-900 dark:text-blue-400 mt-0.5">
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center relative px-2 py-1 rounded-lg transition-colors ${
                isActive ? 'text-blue-800 dark:text-blue-400 font-bold' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 bg-blue-800 dark:bg-blue-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">
                {item.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-blue-800 dark:bg-blue-400 mt-0.5" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
