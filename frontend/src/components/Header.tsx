import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { Globe, ShieldCheck, Bell, Moon, Sun, X, Check, Trash2, Plus, Sparkles, Search } from 'lucide-react';
import PropertyDetailModal from './PropertyDetailModal';
import { mockProperties, Property } from '../data/mockProperties';

interface HeaderProps {
  onOpenSearch?: () => void;
}

export default function Header({ onOpenSearch }: HeaderProps) {
  const { language, toggleLanguage, t } = useLanguage();
  const { darkMode, toggleDarkMode } = useTheme();
  const {
    notifications,
    savedSearches,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
    addSavedSearch,
    removeSavedSearch,
    triggerMockNewListingAlert,
  } = useNotifications();

  const [showNotifDrawer, setShowNotifDrawer] = useState(false);
  const [activeTab, setActiveTab] = useState<'alerts' | 'saved_searches'>('alerts');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // New saved search inputs
  const [newKeyword, setNewKeyword] = useState('');
  const [newSubCity, setNewSubCity] = useState('');

  const handleAddSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyword.trim()) return;
    addSavedSearch(newKeyword.trim(), newSubCity.trim() || undefined);
    setNewKeyword('');
    setNewSubCity('');
  };

  const handleNotificationClick = (notif: any) => {
    markAsRead(notif.id);
    if (notif.propertyId) {
      const found = mockProperties.find((p) => String(p.id) === String(notif.propertyId));
      if (found) {
        setSelectedProperty(found);
        setShowNotifDrawer(false);
      }
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-800 shadow-2xs transition-colors">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-800 dark:bg-blue-700 flex items-center justify-center text-white font-bold text-sm shadow-xs tracking-tighter">
              ZD
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-bold text-base tracking-tight text-blue-800 dark:text-blue-400">
                  {t('appName')}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-blue-700 dark:text-blue-300 font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 hidden sm:inline-block">
                  0% Commission
                </span>
              </div>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight">
                {t('tagline')}
              </span>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Verified Badge */}
            <div className="hidden md:flex items-center gap-1 text-xs text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              <span>Direct Telegram Verified</span>
            </div>

            {/* Notification Bell Button */}
            <button
              onClick={() => setShowNotifDrawer(true)}
              className="relative p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors"
              title="Saved Search Notifications & Alerts"
            >
              <Bell className="w-4 h-4 text-blue-800 dark:text-blue-400" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse shadow-2xs">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Dark Mode Quick Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-600" />
              )}
            </button>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors"
              title="Switch Language / ቋንቋ ይቀይሩ"
            >
              <Globe className="w-3.5 h-3.5 text-blue-800 dark:text-blue-400" />
              <span>{language === 'en' ? 'አማርኛ' : 'English'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Notifications & Saved Searches Modal Drawer */}
      {showNotifDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-md h-full flex flex-col shadow-2xl border-l border-zinc-200 dark:border-zinc-800">
            {/* Header */}
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/90">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-800 dark:text-blue-400" />
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  Alerts & Saved Searches
                </h2>
              </div>
              <button
                onClick={() => setShowNotifDrawer(false)}
                className="p-1.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Sub-Tabs */}
            <div className="flex border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('alerts')}
                className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'alerts'
                    ? 'border-blue-800 dark:border-blue-500 text-blue-800 dark:text-blue-400 font-bold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                <span>Alert Notifications</span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px]">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('saved_searches')}
                className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'saved_searches'
                    ? 'border-blue-800 dark:border-blue-500 text-blue-800 dark:text-blue-400 font-bold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                <span>Saved Search Criteria ({savedSearches.length})</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeTab === 'alerts' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      Notifications regarding saved searches & price updates
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-[11px] text-blue-800 dark:text-blue-400 hover:underline font-semibold"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-xs text-zinc-500 dark:text-zinc-400 space-y-2">
                      <Bell className="w-8 h-8 mx-auto text-zinc-300 dark:text-zinc-700" />
                      <p>No notifications yet.</p>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer relative group ${
                          !notif.isRead
                            ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
                            : 'bg-white dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 pr-6">
                            <div className="flex items-center gap-1.5">
                              {!notif.isRead && (
                                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                              )}
                              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                                {notif.title}
                              </h4>
                            </div>
                            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              {notif.message}
                            </p>
                            <div className="flex items-center gap-2 pt-1 text-[10px] text-zinc-400 dark:text-zinc-500">
                              <span>
                                {new Date(notif.createdAt).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                              {notif.matchedCriteria && (
                                <span className="bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 px-2 py-0.5 rounded font-semibold">
                                  Alert: {notif.matchedCriteria}
                                </span>
                              )}
                              {notif.propertyId && (
                                <span className="text-blue-800 dark:text-blue-400 underline font-medium">
                                  Tap to View Property →
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeNotification(notif.id);
                            }}
                            className="p-1 rounded text-zinc-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 right-3"
                            title="Delete notification"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}

                  {/* Simulator Trigger */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() =>
                        triggerMockNewListingAlert(
                          '3-Bedroom Apartment in Bole Atlas',
                          'Bole',
                          'prop-1'
                        )
                      }
                      className="w-full py-2 px-3 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                      <span>Simulate Incoming Saved Search Match Alert</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'saved_searches' && (
                <div className="space-y-4">
                  {/* Add New Saved Search Form */}
                  <form onSubmit={handleAddSearch} className="bg-zinc-50 dark:bg-zinc-800/60 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-2.5">
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      Create New Saved Search Alert
                    </div>
                    <div className="space-y-2 text-xs">
                      <input
                        type="text"
                        placeholder="Keyword e.g., Bole Apartment, Summit Land, Toyota Vitz"
                        value={newKeyword}
                        onChange={(e) => setNewKeyword(e.target.value)}
                        className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-blue-800"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Sub-city / Area (Optional) e.g., Bole, CMC, Megenagna"
                        value={newSubCity}
                        onChange={(e) => setNewSubCity(e.target.value)}
                        className="w-full p-2.5 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-blue-800"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 bg-blue-800 hover:bg-blue-900 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Save Search Alert</span>
                    </button>
                  </form>

                  {/* Existing Saved Searches */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      Active Alerts ({savedSearches.length})
                    </div>

                    {savedSearches.map((search) => (
                      <div
                        key={search.id}
                        className="p-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-zinc-900 dark:text-zinc-100">
                            {search.keyword}
                          </div>
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {search.subCity ? `Location: ${search.subCity} • ` : ''}Added {search.createdAt}
                          </div>
                        </div>

                        <button
                          onClick={() => removeSavedSearch(search.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          title="Remove alert"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal when property clicked from notification */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </>
  );
}

